import React from "react";
import { Heart, UserCheck, Sparkles, MessageCircle } from "lucide-react";
import { CARE_PRINCIPLES } from "@/data/site";

const ICON_MAP = {
  Heart,
  UserCheck,
  Sparkles,
  MessageCircle,
};

export function CarePrinciplesStrip() {
  return (
    <section className="py-10">
      <div className="avenor-container">
        <div className="rounded-[24px] bg-[#E5F2F5] px-8 py-12 md:px-14 md:py-14">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {CARE_PRINCIPLES.map((principle) => {
              const Icon = ICON_MAP[principle.icon];
              return (
                <div key={principle.title} className="flex items-start gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-white text-[#167C8C] shadow-xs">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="text-lg font-semibold text-[#103D48]">
                      {principle.title}
                    </h3>
                    <p className="text-[15px] leading-relaxed text-[#52636B]">
                      {principle.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
