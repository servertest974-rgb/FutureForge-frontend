'use client';

import React from 'react';
import { Edit3, Trash2 } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

const cellCls = 'border border-slate-300 px-2.5 py-2 text-[12px] text-slate-800 whitespace-nowrap';
const headCellCls =
  'border border-white/25 px-2.5 py-2 text-[11.5px] font-extrabold text-white text-center whitespace-nowrap';

export default function SurveyExcelGrid({
  items = [],
  onEditRow,
  onDeleteRow,
  showVolunteerMeta = false,
}) {
  const { lang, bi } = useLanguage();
  const isHi = lang === 'hi';

  if (items.length === 0) {
    return (
      <div className="rounded-xl border border-slate-200 bg-slate-50 py-12 text-center text-xs text-slate-500">
        {bi(
          'No family survey entries recorded yet. Add a family using the survey form above.',
          'अभी तक कोई परिवार सर्वेक्षण दर्ज नहीं हुआ है। ऊपर दिए फॉर्म से पहला परिवार जोड़ें।'
        )}
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-slate-300 bg-white shadow-sm overflow-x-auto">
      <table className={`w-full border-collapse text-left ${isHi ? 'font-devanagari' : ''}`}>
        <thead>
          {/* Row 1: Group Headers (Exact A - AF Sheet Structure) */}
          <tr>
            <th rowSpan={2} className={`${headCellCls} bg-[#0B2C52] sticky left-0 z-20`}>
              क्र.
            </th>
            <th rowSpan={2} className={`${headCellCls} bg-[#0B2C52] sticky left-[42px] z-20 min-w-[140px]`}>
              मुखिया का नाम
            </th>
            <th rowSpan={2} className={`${headCellCls} bg-[#0B2C52]`}>
              दूरभाष
            </th>
            <th rowSpan={2} className={`${headCellCls} bg-[#0B2C52]`}>
              कुल सदस्य
            </th>
            <th rowSpan={2} className={`${headCellCls} bg-[#0B2C52]`}>
              15 से 50 वर्ष
            </th>
            <th rowSpan={2} className={`${headCellCls} bg-[#0B2C52]`}>
              50+ वर्ष
            </th>
            <th colSpan={5} className={`${headCellCls} bg-[#5B21B6]`}>
              विद्यार्थी
            </th>
            <th colSpan={5} className={`${headCellCls} bg-[#15803D]`}>
              रोजगार/ व्यवसाय/ धनोपार्जन करने वाले
            </th>
            <th colSpan={5} className={`${headCellCls} bg-[#B45309]`}>
              बेरोजगार युवा
            </th>
            <th colSpan={4} className={`${headCellCls} bg-[#DC2626]`}>
              पढ़ाई छोड़ने वाले युवा / विद्यार्थी
            </th>
            <th colSpan={4} className={`${headCellCls} bg-[#0284C7]`}>
              अन्य कौशल युक्त सदस्य
            </th>
            <th colSpan={2} className={`${headCellCls} bg-[#DB2777]`}>
              स्वास्थ्य
            </th>
            <th rowSpan={2} className={`${headCellCls} bg-[#334155] min-w-[180px]`}>
              परिवार की प्रमुख समस्या
            </th>
            <th rowSpan={2} className={`${headCellCls} bg-[#1E293B]`}>
              ग्राम / वार्ड
            </th>
            {showVolunteerMeta && (
              <th rowSpan={2} className={`${headCellCls} bg-[#1E293B]`}>
                स्वयंसेवक
              </th>
            )}
            {(onEditRow || onDeleteRow) && (
              <th rowSpan={2} className={`${headCellCls} bg-[#0F172A]`}>
                {bi('Actions', 'कार्रवाई')}
              </th>
            )}
          </tr>

          {/* Row 2: Sub-Headers */}
          <tr>
            {/* G - K: विद्यार्थी */}
            <th className={`${headCellCls} bg-[#6D28D9]`}>नाम</th>
            <th className={`${headCellCls} bg-[#6D28D9]`}>कक्षा</th>
            <th className={`${headCellCls} bg-[#6D28D9]`}>कौशल</th>
            <th className={`${headCellCls} bg-[#6D28D9]`}>रुचि</th>
            <th className={`${headCellCls} bg-[#6D28D9]`}>दूरभाष</th>

            {/* L - P: रोजगार */}
            <th className={`${headCellCls} bg-[#16A34A]`}>नाम</th>
            <th className={`${headCellCls} bg-[#16A34A]`}>कार्य</th>
            <th className={`${headCellCls} bg-[#16A34A]`}>कौशल</th>
            <th className={`${headCellCls} bg-[#16A34A]`}>रुचि</th>
            <th className={`${headCellCls} bg-[#16A34A]`}>दूरभाष</th>

            {/* Q - U: बेरोजगार युवा */}
            <th className={`${headCellCls} bg-[#D97706]`}>नाम</th>
            <th className={`${headCellCls} bg-[#D97706]`}>शिक्षा</th>
            <th className={`${headCellCls} bg-[#D97706]`}>कौशल</th>
            <th className={`${headCellCls} bg-[#D97706]`}>रुचि</th>
            <th className={`${headCellCls} bg-[#D97706]`}>दूरभाष</th>

            {/* V - Y: पढ़ाई छोड़ने वाले */}
            <th className={`${headCellCls} bg-[#EF4444]`}>नाम</th>
            <th className={`${headCellCls} bg-[#EF4444]`}>पिछली उत्तीर्ण कक्षा</th>
            <th className={`${headCellCls} bg-[#EF4444]`}>दूरभाष</th>
            <th className={`${headCellCls} bg-[#EF4444]`}>पढ़ाई छोड़ने का कारण</th>

            {/* Z - AC: अन्य कौशल युक्त सदस्य */}
            <th className={`${headCellCls} bg-[#0EA5E9]`}>नाम</th>
            <th className={`${headCellCls} bg-[#0EA5E9]`}>कौशल</th>
            <th className={`${headCellCls} bg-[#0EA5E9]`}>आयु</th>
            <th className={`${headCellCls} bg-[#0EA5E9]`}>दूरभाष</th>

            {/* AD - AE: स्वास्थ्य */}
            <th className={`${headCellCls} bg-[#EC4899]`}>अस्वस्थ का नाम</th>
            <th className={`${headCellCls} bg-[#EC4899]`}>बीमारी/रोग</th>
          </tr>
        </thead>

        <tbody>
          {items.map((row, idx) => {
            const bg = idx % 2 === 1 ? 'bg-slate-50' : 'bg-white';
            return (
              <tr key={row._id} className={`${bg} hover:bg-orange-50/50 transition`}>
                <td className={`${cellCls} ${bg} font-bold text-center text-[#0B2C52] sticky left-0 z-10`}>
                  {row.serialNo || idx + 1}
                </td>
                <td className={`${cellCls} ${bg} font-bold text-[#0B2C52] sticky left-[42px] z-10`}>
                  {row.headName}
                </td>
                <td className={cellCls}>{row.headPhone}</td>
                <td className={`${cellCls} text-center font-bold`}>{row.totalMembers}</td>
                <td className={`${cellCls} text-center`}>{row.members15To50 ?? 0}</td>
                <td className={`${cellCls} text-center`}>{row.members50Plus ?? 0}</td>

                {/* G - K */}
                <td className={cellCls}>{row.student?.name || '—'}</td>
                <td className={cellCls}>{row.student?.className || '—'}</td>
                <td className={cellCls}>{row.student?.skill || '—'}</td>
                <td className={cellCls}>{row.student?.interest || '—'}</td>
                <td className={cellCls}>{row.student?.phone || '—'}</td>

                {/* L - P */}
                <td className={cellCls}>{row.employed?.name || '—'}</td>
                <td className={cellCls}>{row.employed?.work || '—'}</td>
                <td className={cellCls}>{row.employed?.skill || '—'}</td>
                <td className={cellCls}>{row.employed?.interest || '—'}</td>
                <td className={cellCls}>{row.employed?.phone || '—'}</td>

                {/* Q - U */}
                <td className={cellCls}>{row.unemployed?.name || '—'}</td>
                <td className={cellCls}>{row.unemployed?.education || '—'}</td>
                <td className={cellCls}>{row.unemployed?.skill || '—'}</td>
                <td className={cellCls}>{row.unemployed?.interest || '—'}</td>
                <td className={cellCls}>{row.unemployed?.phone || '—'}</td>

                {/* V - Y */}
                <td className={cellCls}>{row.dropout?.name || '—'}</td>
                <td className={cellCls}>{row.dropout?.lastPassedClass || '—'}</td>
                <td className={cellCls}>{row.dropout?.phone || '—'}</td>
                <td className={cellCls}>{row.dropout?.reason || '—'}</td>

                {/* Z - AC */}
                <td className={cellCls}>{row.skilledMember?.name || '—'}</td>
                <td className={cellCls}>{row.skilledMember?.skill || '—'}</td>
                <td className={`${cellCls} text-center`}>{row.skilledMember?.age || '—'}</td>
                <td className={cellCls}>{row.skilledMember?.phone || '—'}</td>

                {/* AD - AE */}
                <td className={cellCls}>{row.health?.patientName || '—'}</td>
                <td className={cellCls}>{row.health?.disease || '—'}</td>

                {/* AF + Metadata */}
                <td className={`${cellCls} whitespace-normal min-w-[200px]`}>
                  {row.majorProblem || '—'}
                </td>
                <td className={cellCls}>{row.villageName}</td>
                {showVolunteerMeta && (
                  <td className={cellCls}>
                    <span className="font-mono font-bold text-[#0B2C52]">{row.volunteerId}</span>
                    {row.volunteerName ? ` (${row.volunteerName})` : ''}
                  </td>
                )}
                {(onEditRow || onDeleteRow) && (
                  <td className={`${cellCls} text-right space-x-1`}>
                    {onEditRow && (
                      <button
                        type="button"
                        onClick={() => onEditRow(row)}
                        className="inline-flex items-center gap-1 px-2 py-1 rounded bg-slate-100 hover:bg-[#0B2C52] hover:text-white text-slate-700 font-bold transition"
                      >
                        <Edit3 className="w-3 h-3" />
                        <span>{bi('Edit', 'संपादित')}</span>
                      </button>
                    )}
                    {onDeleteRow && (
                      <button
                        type="button"
                        onClick={() => onDeleteRow(row)}
                        aria-label="Delete"
                        className="inline-flex items-center p-1 rounded bg-rose-50 hover:bg-rose-600 hover:text-white text-rose-600 transition"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </td>
                )}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
