import { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, FileImage, LockKeyhole, ShieldCheck, Trash2, Upload, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { ReactNode } from 'react';
import type { User } from '../services/api';
import { modules } from '../constants/modules';

export function AdminScreen({ user }: { user: User }) {
  const mainAdmin = user.role === 'MAIN_ADMIN';
  const contentModules = modules.filter((module) =>
    module.endpoint && (mainAdmin || user.departments?.includes(module.slug) === true),
  );
  return (
    <div className="page-stack">
      <div className="page-heading"><span className="eyebrow">RESTRICTED AREA</span><h1>Admin workspace</h1><p>Administrative actions are enforced by the backend.</p></div>
      <div className="admin-access"><ShieldCheck size={23} /><span><strong>{mainAdmin ? 'Main administrator' : 'Administrator'}</strong><small>Signed in as {user.name} · role: {user.role}</small></span><LockKeyhole size={19} /></div>
      <section>
        <div className="section-title"><div><span className="eyebrow">CONTENT</span><h2>Manage published content</h2></div></div>
        {contentModules.length ? <div className="module-list">{contentModules.map((module) => {
          const Icon = module.icon;
          return <Link className="module-tile" to={`/module/${module.slug}`} key={module.slug}><span className="module-icon"><Icon size={20} /></span><span className="module-tile-copy"><strong>{module.title}</strong><small>View published items and available content tools</small></span><ArrowUpRight size={17} /></Link>;
        })}</div> : <div className="notice-card"><LockKeyhole size={20} /><span>No authorised departments are assigned to this admin account. Ask the Main Admin to configure department access.</span></div>}
      </section>
      <section className="admin-tools">
        <div className="section-title"><div><span className="eyebrow">ADMINISTRATION</span><h2>More tools</h2></div></div>
        {mainAdmin && <AdminTool icon={<Users />} title="User and admin management" detail="Requires user-management endpoints and backend permission scopes." />}
        <AdminTool icon={<FileImage />} title="Media library" detail="Choose files and preview them below. Permanent upload and deletion require the Railway media API." />
        <AdminTool icon={<ShieldCheck />} title="Exams, coins, reports and audit logs" detail="Management endpoints are not currently documented in this frontend's backend contract." />
        {!mainAdmin && <p className="caption-note">Department tools are shown only when access is returned for this account. The backend must enforce these permissions on every request.</p>}
      </section>
      <MediaPreview />
      <div className="missing-api-note"><LockKeyhole size={17} /> Missing backend contract: admin CRUD, department-level permissions, media upload/delete, reports and audit logs.</div>
    </div>
  );
}

function MediaPreview() {
  const [file, setFile] = useState<File | null>(null);
  const previewUrl = useMemo(() => file ? URL.createObjectURL(file) : '', [file]);
  useEffect(() => () => { if (previewUrl) URL.revokeObjectURL(previewUrl); }, [previewUrl]);
  return (
    <section className="compose-card">
      <div className="section-title"><div><span className="eyebrow">MEDIA PREVIEW</span><h2>Prepare a media item</h2></div><Upload size={19} className="muted-icon" /></div>
      <label>Media title<input maxLength={120} placeholder="Enter a title" /></label>
      <label>Description<textarea maxLength={2000} rows={3} placeholder="Add a description" /></label>
      <label>Destination<select defaultValue="lessons"><option value="lessons">Lessons</option><option value="white-house">White House</option><option value="estates">Estates</option><option value="schools">Schools</option><option value="broadcasts">Broadcasts</option><option value="announcements">Announcements</option></select></label>
      <label className="file-picker">Choose an image or video<input type="file" accept="image/*,video/*" onChange={(event) => setFile(event.target.files?.[0] || null)} /></label>
      {file && <div className="selected-media">
        {file.type.startsWith('image/') ? <img src={previewUrl} alt="Selected media preview" /> : file.type.startsWith('video/') ? <video src={previewUrl} controls playsInline preload="metadata" /> : null}
        <span><strong>{file.name}</strong><small>{(file.size / (1024 * 1024)).toFixed(1)} MB · preview only</small></span>
        <button type="button" className="remove-media" aria-label="Remove selected media" onClick={() => setFile(null)}><Trash2 size={17} /></button>
      </div>}
      <p className="caption-note">Permanent uploads, upload progress, replacement and deletion are disabled until the backend provides a persistent media API. This preview is not saved.</p>
    </section>
  );
}

function AdminTool({ icon, title, detail }: { icon: ReactNode; title: string; detail: string }) {
  return <div className="admin-tool">{icon}<span><strong>{title}</strong><small>{detail}</small></span></div>;
}
