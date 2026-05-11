import React from "react";
import Icon from "components/AppIcon";

const CyberSecurityBadge = () => (
  <section className="px-4 md:px-6 lg:px-8 pb-12">
    <div className="max-w-4xl mx-auto">
      <div
        className="rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-center gap-6"
        style={{
          background: "linear-gradient(135deg, rgba(16,185,129,0.08) 0%, rgba(30,58,138,0.15) 100%)",
          border: "1px solid rgba(16,185,129,0.2)",
        }}
      >
        <div
          className="w-16 h-16 md:w-20 md:h-20 rounded-2xl flex items-center justify-center flex-shrink-0"
          style={{ backgroundColor: "rgba(16,185,129,0.15)", border: "1px solid rgba(16,185,129,0.3)" }}
        >
          <Icon name="ShieldCheck" size={36} color="var(--color-success)" strokeWidth={1.5} />
        </div>
        <div className="text-center md:text-left flex-1">
          <div className="flex items-center justify-center md:justify-start gap-2 mb-2">
            <h3
              className="text-lg md:text-xl font-semibold"
              style={{ fontFamily: "var(--font-heading)", color: "var(--color-success)" }}
            >
              Cybersecurity Protected
            </h3>
            <span
              className="text-xs px-2 py-0.5 rounded-full font-medium"
              style={{ backgroundColor: "rgba(16,185,129,0.15)", color: "var(--color-success)", border: "1px solid rgba(16,185,129,0.3)" }}
            >
              SSL Secured
            </span>
          </div>
          <p className="text-sm text-slate-400 max-w-xl">
            Your data and payments are protected with 256-bit SSL encryption, PCI DSS compliance, and real-time fraud detection. Book with confidence — your security is our priority.
          </p>
          <div className="flex flex-wrap justify-center md:justify-start gap-4 mt-4">
            {[
              { icon: "Lock", label: "256-bit SSL" },
              { icon: "CreditCard", label: "PCI DSS" },
              { icon: "Eye", label: "Fraud Detection" },
              { icon: "RefreshCw", label: "24/7 Monitoring" },
            ]?.map((item) => (
              <div key={item?.label} className="flex items-center gap-1.5">
                <Icon name={item?.icon} size={14} color="var(--color-success)" strokeWidth={2} />
                <span className="text-xs text-slate-400">{item?.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default CyberSecurityBadge;