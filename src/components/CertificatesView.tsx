import { useState } from 'react';
import { Award, CheckCircle2, Lock, Printer } from 'lucide-react';
import { CERTIFICATES } from '../data/certificates';
import { CertificateDefinition, LearnerProgressState } from '../types/coding';
import { getSessionProgress } from '../utils/storage';

interface CertificatesViewProps {
  progressState: LearnerProgressState;
  onUpdateName: (name: string) => void;
  onGoToSession: (sessionId: number) => void;
}

const SEAL_IMAGE_PATH = '/src/assets/images/certificate_award_seal_1797002427405.jpg';

export function CertificatesView({
  progressState,
  onUpdateName,
  onGoToSession,
}: CertificatesViewProps) {
  const [nameInput, setNameInput] = useState(progressState.learnerName);
  const [selectedCert, setSelectedCert] = useState<CertificateDefinition | null>(null);
  const [sealFailed, setSealFailed] = useState(false);

  const isCertEarned = (cert: CertificateDefinition) =>
    cert.requiredSessions.every(
      (id) => getSessionProgress(progressState, id).testCompleted
    );

  const getCertProgressCount = (cert: CertificateDefinition) =>
    cert.requiredSessions.filter(
      (id) => getSessionProgress(progressState, id).testCompleted
    ).length;

  const getCertAverageMarks = (cert: CertificateDefinition) => {
    const marks = cert.requiredSessions
      .map((id) => getSessionProgress(progressState, id).testMarks)
      .filter((m): m is number => m !== null);
    if (marks.length === 0) return 0;
    return Math.round(marks.reduce((a, b) => a + b, 0) / marks.length);
  };

  const earnedList = CERTIFICATES.filter(isCertEarned);
  const activeCert = selectedCert ?? earnedList[earnedList.length - 1] ?? CERTIFICATES[0];
  const activeEarned = isCertEarned(activeCert);

  const handleSaveName = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = nameInput.trim();
    if (trimmed) onUpdateName(trimmed);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8">
      <div className="no-print mb-8 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <p className="text-xs font-semibold text-amber-700">
            Achievement Awards · {earnedList.length} of {CERTIFICATES.length} Certificates Earned
          </p>
          <h1 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            Certificates & Awards
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm text-slate-600">
            Earn your Starter Certificate right after Session 1’s Coding Test, collect all 5
            Chapter Certificates, and unlock the Grand 30-Session Graduate Certificate.
          </p>
        </div>

        {/* Name Personalization Form */}
        <form onSubmit={handleSaveName} className="flex items-center gap-2 shrink-0">
          <label htmlFor="learner-name" className="text-xs font-semibold text-slate-600">
            Name on Certificate:
          </label>
          <input
            id="learner-name"
            type="text"
            maxLength={40}
            value={nameInput}
            onChange={(e) => setNameInput(e.target.value)}
            className="w-44 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium text-slate-900 focus:border-sky-500 focus:outline-none"
          />
          <button
            type="submit"
            className="rounded-lg bg-slate-900 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-slate-800 transition-colors"
          >
            Update
          </button>
        </form>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Certificate Selector List */}
        <div className="no-print lg:col-span-5 space-y-3">
          {CERTIFICATES.map((cert) => {
            const earned = isCertEarned(cert);
            const doneCount = getCertProgressCount(cert);
            const isSelected = activeCert.id === cert.id;

            return (
              <button
                key={cert.id}
                type="button"
                onClick={() => setSelectedCert(cert)}
                className={`w-full text-left rounded-xl border p-4 transition-all ${
                  isSelected
                    ? 'border-sky-600 bg-white shadow-sm ring-1 ring-sky-600/20'
                    : 'border-slate-200 bg-white hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-slate-500">{cert.subtitle}</span>
                  {earned ? (
                    <span className="inline-flex items-center gap-1 font-bold text-emerald-700">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      <span>Earned</span>
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 font-mono tabular-nums text-slate-500">
                      <Lock className="h-3.5 w-3.5" />
                      <span>
                        {doneCount}/{cert.requiredSessions.length}
                      </span>
                    </span>
                  )}
                </div>

                <h3 className="mt-1 text-base font-bold text-slate-900">{cert.title}</h3>
                <p className="mt-0.5 text-xs text-slate-500">{cert.requirementText}</p>
              </button>
            );
          })}
        </div>

        {/* Certificate Preview / Printable Diploma */}
        <div className="lg:col-span-7">
          {activeEarned ? (
            <div className="space-y-4">
              <div className="no-print flex items-center justify-between gap-3">
                <span className="text-xs font-semibold text-emerald-700">
                  Unlocked & Ready to Print
                </span>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-2 rounded-lg bg-sky-600 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-700 transition-colors"
                >
                  <Printer className="h-4 w-4" />
                  <span>Print / Save Certificate PDF</span>
                </button>
              </div>

              <div className="certificate-print-sheet relative rounded-2xl border-4 border-double border-slate-300 bg-white p-8 sm:p-10 shadow-sm text-center">
                <div className="text-xs font-bold tracking-widest uppercase text-sky-700">
                  CodeSprout Programming Academy
                </div>
                <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-slate-900">
                  Certificate of Achievement
                </h2>
                <p className="mt-1 text-sm font-medium text-slate-500">{activeCert.title}</p>

                <div className="my-6 flex justify-center">
                  {!sealFailed ? (
                    <img
                      src={SEAL_IMAGE_PATH}
                      alt="Official CodeSprout Gold and Blue Achievement Seal"
                      referrerPolicy="no-referrer"
                      onError={() => setSealFailed(true)}
                      className="h-28 w-28 object-contain"
                    />
                  ) : (
                    <div className="flex h-24 w-24 items-center justify-center rounded-full border-2 border-amber-400 bg-amber-50 text-amber-700">
                      <Award className="h-12 w-12" />
                    </div>
                  )}
                </div>

                <p className="text-xs text-slate-500">This certifies that</p>
                <div className="mt-1 text-2xl sm:text-3xl font-extrabold text-slate-900 border-b border-slate-200 pb-3 mx-auto max-w-md">
                  {progressState.learnerName}
                </div>

                <p className="mt-4 mx-auto max-w-lg text-sm leading-relaxed text-slate-600">
                  {activeCert.description}
                </p>

                <div className="mt-8 grid grid-cols-3 gap-4 border-t border-slate-100 pt-5 text-xs text-slate-600">
                  <div>
                    <div className="text-slate-400">Average Mark</div>
                    <div className="mt-0.5 font-mono font-bold text-slate-900 tabular-nums">
                      {getCertAverageMarks(activeCert)} / 100
                    </div>
                  </div>
                  <div>
                    <div className="text-slate-400">Sessions Passed</div>
                    <div className="mt-0.5 font-mono font-bold text-slate-900 tabular-nums">
                      {activeCert.requiredSessions.length} / {activeCert.requiredSessions.length}
                    </div>
                  </div>
                  <div>
                    <div className="text-slate-400">Awarded Date</div>
                    <div className="mt-0.5 font-mono font-bold text-slate-900 tabular-nums">
                      {new Date().toLocaleDateString()}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="rounded-2xl border border-slate-200 bg-white p-8 sm:p-10 text-center shadow-xs">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 text-slate-500">
                <Lock className="h-6 w-6" />
              </div>
              <h2 className="mt-4 text-xl font-bold text-slate-900">{activeCert.title}</h2>
              <p className="mt-1 text-xs font-medium text-slate-500">{activeCert.subtitle}</p>
              <p className="mt-3 mx-auto max-w-md text-sm text-slate-600">
                {activeCert.description}
              </p>

              <div className="mt-6 mx-auto max-w-sm rounded-lg border border-slate-200 bg-slate-50 p-4">
                <div className="flex items-center justify-between text-xs font-semibold text-slate-700">
                  <span>Requirement: {activeCert.requirementText}</span>
                  <span className="font-mono tabular-nums">
                    {getCertProgressCount(activeCert)} / {activeCert.requiredSessions.length}
                  </span>
                </div>
                <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-slate-200">
                  <div
                    className="h-full bg-sky-600 transition-all"
                    style={{
                      width: `${Math.round(
                        (getCertProgressCount(activeCert) / activeCert.requiredSessions.length) *
                          100
                      )}%`,
                    }}
                  />
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  const nextPending =
                    activeCert.requiredSessions.find(
                      (id) => !getSessionProgress(progressState, id).testCompleted
                    ) ?? activeCert.requiredSessions[0];
                  onGoToSession(nextPending);
                }}
                className="mt-6 rounded-lg bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-sky-700 transition-colors"
              >
                Work Toward This Certificate
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
