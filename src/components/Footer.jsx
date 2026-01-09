import React from "react";
import { Shield } from "lucide-react";

const Footer = () => {
  return (
    <div className="border-t border-border py-8">
      <div className="max-w-7xl px-4 mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-linear-to-br from-primary to-primary-glow flex items-center justify-center">
              <Shield className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold">SecureAuth</span>
          </div>
          <p className="text-sm text-muted-foreground">
            © 2024 SecureAuth. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Footer;
