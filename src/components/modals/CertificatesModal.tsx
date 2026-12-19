import React from 'react';
import { DialoguePanel } from '../DialoguePanel';
import { certificatesData, ongoingProgramsData } from '../../data/certificates';
import { ExternalLink, CheckCircle, GraduationCap, Award, Users } from 'lucide-react';

interface CertificatesModalProps {
  onClose: () => void;
}

export const CertificatesModal: React.FC<CertificatesModalProps> = ({ onClose }) => {
  return (
    <DialoguePanel
      title="The Bookshelf — Certificates & Learning"
      badgeText="Location E"
      subtitle="Completed Credentials & Ongoing Programs"
      onClose={onClose}
      maxWidth="max-w-4xl"
    >
      <div className="space-y-7">

        <p className="text-xs sm:text-sm text-[#dcd7eb] pb-3 border-b border-[#3c3749]">
          Completed learning credentials listed separately from ongoing community programs.
          Registrations that have not been completed are intentionally excluded.
        </p>

        {/* Completed Credentials Grid */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-xs font-mono text-[#4ade80] uppercase">
            <Award className="w-4 h-4" />
            <span>Completed Credentials ({certificatesData.length})</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {certificatesData.map(cert => (
              <div
                key={cert.id}
                className="bg-[#201e30] border-2 border-[#3c3749] hover:border-[#93c5fd] rounded-xl p-4 shadow-pixel flex flex-col justify-between transition-all"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-2.5">
                    <div className="flex items-start gap-3">
                      <div className="w-9 h-9 rounded-lg bg-[#161522] border border-[#3b82f6]/40 flex items-center justify-center text-[#93c5fd] flex-shrink-0 mt-0.5">
                        <GraduationCap className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-sm text-[#f7edd0] leading-snug">
                          {cert.title}
                        </h4>
                        <p className="text-xs text-[#a5a0b8] font-mono mt-0.5">
                          {cert.issuer}
                        </p>
                        {cert.date && (
                          <p className="text-[11px] text-[#fbb938] font-mono mt-0.5">
                            📅 {cert.date}
                          </p>
                        )}
                        {cert.certificateNo && (
                          <p className="text-[10px] text-[#93c5fd] font-mono mt-0.5">
                            ID: {cert.certificateNo}
                          </p>
                        )}
                      </div>
                    </div>

                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#15803d]/20 border border-[#22c55e]/40 text-[#4ade80] flex items-center gap-1 flex-shrink-0">
                      <CheckCircle className="w-3 h-3" />
                      <span>{cert.status}</span>
                    </span>
                  </div>

                  <div className="mt-3 mb-4">
                    <span className="text-[10px] font-mono text-[#8f88a8] uppercase block mb-1.5">
                      Topics Covered:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {cert.skillsCovered.map(skill => (
                        <span
                          key={skill}
                          className="px-2 py-0.5 rounded bg-[#161522] border border-[#312e44] text-[10px] font-mono text-[#93c5fd]"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-[#2e2a3f] flex items-center justify-between text-xs font-mono">
                  {cert.credentialUrl ? (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#fbb938] hover:text-[#ffe17d] transition-colors"
                    >
                      <ExternalLink className="w-3 h-3" />
                      <span>Verify Credential</span>
                    </a>
                  ) : (
                    <span className="text-[#6d6682] text-[11px] italic">
                      Completed credential
                    </span>
                  )}

                  <div className="flex items-center gap-1 text-[#a5a0b8] text-[10px]">
                    <Award className="w-3 h-3 text-[#fbb938]" />
                    <span>Verified</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Ongoing Learning & Community Activities (Strictly Separate from Completed Certs) */}
        {ongoingProgramsData.length > 0 && (
          <div className="space-y-3 pt-4 border-t border-[#3c3749]">
            <div className="flex items-center gap-2 text-xs font-mono text-[#fbb938] uppercase">
              <Users className="w-4 h-4" />
              <span>Ongoing Learning & Community Programs</span>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {ongoingProgramsData.map(prog => (
                <div
                  key={prog.id}
                  className="bg-[#242033] border-2 border-[#fbb938]/50 rounded-xl p-4 shadow-pixel space-y-2.5"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                    <div>
                      <h4 className="font-semibold text-sm text-[#f7edd0]">
                        {prog.title}
                      </h4>
                      <p className="text-xs text-[#a5a0b8] font-mono">
                        {prog.organization}
                      </p>
                    </div>
                    <span className="text-[10px] font-mono px-2.5 py-0.5 rounded bg-[#fbb938]/15 border border-[#fbb938]/50 text-[#fbb938] self-start flex-shrink-0">
                      {prog.statusLabel}
                    </span>
                  </div>

                  <p className="text-xs text-[#dcd7eb] leading-relaxed">
                    {prog.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {prog.tags.map(tag => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 rounded bg-[#161522] border border-[#312e44] text-[10px] font-mono text-[#fde68a]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </DialoguePanel>
  );
};
