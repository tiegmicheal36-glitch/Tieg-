import { ArrowRight, BadgeCheck, Bell, ChevronRight, LogOut, Shield, UserRound } from 'lucide-react';
import { Link, useOutletContext } from 'react-router-dom';
import type { User } from '../services/api';

type ShellContext = { user: User; onSignOut: () => void; initials: string };

export function ProfileScreen({ user }: { user: User }) {
  const { onSignOut, initials } = useOutletContext<ShellContext>();
  const profileRows = [
    ['Email', user.email],
    ['Country', user.country],
    ['City', user.city],
    ['Gender', user.gender],
    ['Age', user.age ? String(user.age) : undefined],
    ['Estate', user.estate],
    ['Account status', user.status],
  ];
  return (
    <div className="page-stack">
      <div className="page-heading"><span className="eyebrow">YOUR ACCOUNT</span><h1>Profile</h1><p>Manage your Mount Zion City account.</p></div>
      <section className="profile-card">
        <div className="profile-avatar">{user.avatarUrl ? <img src={user.avatarUrl} alt="" /> : initials}</div>
        <div><h2>{user.name}</h2><span className="role-label"><BadgeCheck size={14} /> {user.role.replaceAll('_', ' ')}</span></div>
      </section>
      <section className="details-card">
        <div className="section-title"><div><span className="eyebrow">PROFILE DETAILS</span><h2>Your information</h2></div><UserRound size={19} className="muted-icon" /></div>
        {profileRows.map(([label, value]) => <div className="detail-row" key={label}><span>{label}</span><strong>{value || 'Not provided'}</strong></div>)}
        <p className="caption-note">Profile edits and profile photo uploads need a backend profile-update endpoint.</p>
      </section>
      <section className="settings-list">
        <Link to="/notifications" className="settings-item"><Bell size={19} /><span><strong>Notifications</strong><small>Notification settings and updates</small></span><ChevronRight size={18} /></Link>
        {user.role === 'ADMIN' || user.role === 'MAIN_ADMIN' ? <Link to="/admin" className="settings-item"><Shield size={19} /><span><strong>Admin workspace</strong><small>Manage authorised city content</small></span><ChevronRight size={18} /></Link> : null}
        <Link to="/module/support" className="settings-item"><UserRound size={19} /><span><strong>Help and support</strong><small>Contact the Mount Zion City team</small></span><ChevronRight size={18} /></Link>
      </section>
      <button className="sign-out-button" onClick={onSignOut}><LogOut size={18} /> Sign out <ArrowRight size={17} /></button>
      <p className="caption-note centered-note">Mount Zion City · The Lamb and His 144,000</p>
    </div>
  );
}
