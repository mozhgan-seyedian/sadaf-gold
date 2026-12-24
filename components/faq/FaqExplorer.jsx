"use client";

import { Gem, Minus, Plus } from "lucide-react";
import { useState } from "react";

export default function FaqExplorer({ initialItems = [] }) {
  const [open, setOpen] = useState(null);
  const faqItems = initialItems;

  return (
    <>
      {faqItems.length > 0 ? (
        <ul className="mx-auto grid max-w-[1100px] items-start gap-3">
          {faqItems.map((item, index) => {
            const on = open === item.id;

            return (
              <li
                key={item.id}
                className={`rounded-[26px] border transition-colors ${
                  on
                    ? "border-chocolate/30 bg-surface"
                    : "border-chocolate/[.14] bg-card"
                }`}
              >
                <h2>
                  <button
                    type="button"
                    aria-expanded={on}
                    aria-controls={`a-${item.id}`}
                    onClick={() => setOpen(on ? null : item.id)}
                    className="flex min-h-[72px] w-full items-center gap-4 px-5 py-4 text-start"
                  >
                    <span className="grid size-9 shrink-0 place-items-center rounded-full bg-pale text-[12px] text-chocolate">
                      {index + 1}
                    </span>

                    <span className="min-w-0 flex-1 text-[15px] leading-[1.9] text-chocolate">
                      {item.question}
                    </span>

                    <span className="text-milk">
                      {on ? <Minus size={20} /> : <Plus size={20} />}
                    </span>
                  </button>
                </h2>

                <div
                  id={`a-${item.id}`}
                  role="region"
                  className={`grid transition-[grid-template-rows] duration-300 motion-reduce:transition-none ${
                    on ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div
                      className="px-5 pb-6 ps-[72px] text-[14px] leading-[2.2] text-muted"
                      dangerouslySetInnerHTML={{
                        __html: item.answerHtml,
                      }}
                    />
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      ) : (
        <div className="mx-auto max-w-[520px] rounded-[30px] bg-surface py-14 text-center">
          <Gem
            size={40}
            strokeWidth={1}
            className="mx-auto text-milk"
          />
          <h2 className="mb-1.5 mt-2.5 text-lg font-normal">
            پرسش و پاسخی ثبت نشده است.
          </h2>
        </div>
      )}
    </>
  );
}
