"use client";

import { useEffect, useState } from "react";
import AWSModal from "../components/AWSModal";

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  const [showAWSModal, setShowAWSModal] = useState(false);

  useEffect(() => {
    const openHandler = () => setShowAWSModal(true);
    window.addEventListener("open-aws-modal", openHandler);

    return () => window.removeEventListener("open-aws-modal", openHandler);
  }, []);

  return (
    <>
      {children}
      {showAWSModal && <AWSModal onClose={() => setShowAWSModal(false)} />}
    </>
  );
}
