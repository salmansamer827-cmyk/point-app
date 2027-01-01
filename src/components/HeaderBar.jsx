import React from "react";
import VraBadge from "./VraBadge";

export default function HeaderBar({ score = 78, delta = 2.4, metrics }) {
  return (
    <header className="flex items-center justify-between px-4 py-2">
      <VraBadge score={score} delta={delta} metrics={metrics} />
    </header>
  );
}
