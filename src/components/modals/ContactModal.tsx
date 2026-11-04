import React, { useState } from 'react';
import { DialoguePanel } from '../DialoguePanel';
import { profileData } from '../../data/profile';
import { Mail, Linkedin, Github, Copy, Check, ExternalLink, Send, MessageSquare } from 'lucide-react';
import { soundManager } from '../../utils/sound';

interface ContactModalProps {
  onClose: () => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({ onClose }) => {
  const [copied, setCopied] = useState(false);

  const hasEmail = Boolean(profileData.socialLinks.email && profileData.socialLinks.email.trim().length > 0);

  const handleCopyEmail = () => {
    if (hasEmail) {
      navigator.clipboard.writeText(profileData.socialLinks.email!);
      soundManager.playBlip();
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <DialoguePanel
      title="Village Postbox — Contact Me"
      badgeText="Location F"
      subtitle="Connect & Collaborate"
      onClose={onClose}
      maxWidth="max-w-xl"
    >
      <div className="space-y-6">

        {/* Friendly Message */}
        <div className="bg-[#242236] border-2 border-[#4a4458] rounded-xl p-5 shadow-pixel">
          <div className="flex items-center gap-2 text-[#fbb938] font-mono text-xs font-bold uppercase mb-2">
            <MessageSquare className="w-4 h-4" />
            <span>Open for Conversations</span>
          </div>
          <p className="text-sm text-[#f7edd0] leading-relaxed">
            I am always excited to discuss software engineering, hackathon collaborations, AI project ideas, or opportunities. Feel free to connect across any of these verified channels!
          </p>
        </div>

        {/* Social / Professional Direct Channels */}
        <div className="space-y-3">
          
          {/* LinkedIn Card */}
          <a
            href={profileData.socialLinks.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="p-4 rounded-xl bg-[#201e30] border-2 border-[#3c3749] hover:border-[#0a66c2] shadow-pixel flex items-center justify-between group transition-all"
          >
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-[#0a66c2]/15 border border-[#0a66c2]/40 flex items-center justify-center text-[#38bdf8]">
                <Linkedin className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-semibold text-sm text-[#f7edd0] group-hover:text-[#38bdf8] transition-colors">
                  LinkedIn Profile
                </h4>
                <p className="text-xs text-[#a5a0b8] font-mono">
                  linkedin.com/in/kanavlodha2607
                </p>
              </div>
            </div>
            <ExternalLink className="w-4 h-4 text-[#a5a0b8] group-hover:text-[#38bdf8] transition-colors" />
          </a>

          {/* GitHub Card */}
          <a
            href={profileData.socialLinks.github}
            target="_blank"
            rel="noopener noreferrer"
            className="p-4 rounded-xl bg-[#201e30] border-2 border-[#3c3749] hover:border-[#fbb938] shadow-pixel flex items-center justify-between group transition-all"
          >
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-[#fbb938]/15 border border-[#fbb938]/40 flex items-center justify-center text-[#fbb938]">
                <Github className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-semibold text-sm text-[#f7edd0] group-hover:text-[#fbb938] transition-colors">
                  GitHub Profile
                </h4>
                <p className="text-xs text-[#a5a0b8] font-mono">
                  github.com/kanavjedi0726
                </p>
              </div>
            </div>
            <ExternalLink className="w-4 h-4 text-[#a5a0b8] group-hover:text-[#fbb938] transition-colors" />
          </a>

          {/* Email Channel */}
          <div className="p-4 rounded-xl bg-[#201e30] border-2 border-[#3c3749] shadow-pixel flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-[#22c55e]/15 border border-[#22c55e]/40 flex items-center justify-center text-[#4ade80]">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-semibold text-sm text-[#f7edd0]">
                  Email Inquiries
                </h4>
                <p className="text-xs text-[#a5a0b8] font-mono">
                  {hasEmail ? profileData.socialLinks.email : "Email configuration placeholder (edit in src/data/profile.ts)"}
                </p>
              </div>
            </div>

            {hasEmail ? (
              <div className="flex items-center gap-2">
                <a
                  href={`mailto:${profileData.socialLinks.email}`}
                  className="px-3 py-1.5 bg-[#22c55e] hover:bg-[#16a34a] text-[#14141d] font-mono font-bold text-xs rounded-lg flex items-center gap-1.5 transition-all shadow-pixel-sm"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Send Mail</span>
                </a>
                <button
                  onClick={handleCopyEmail}
                  className="px-3 py-1.5 bg-[#2c2a3e] hover:bg-[#3d3a54] text-[#f7edd0] font-mono text-xs rounded-lg border border-[#4a4458] flex items-center gap-1.5 transition-all"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-[#4ade80]" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Copied!' : 'Copy'}</span>
                </button>
              </div>
            ) : (
              <span className="text-[11px] font-mono text-[#7d7794] italic">
                Connect via LinkedIn or GitHub above
              </span>
            )}
          </div>

        </div>

      </div>
    </DialoguePanel>
  );
};
