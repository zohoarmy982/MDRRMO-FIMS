import { Link, useLocation } from "wouter";
import { ArrowLeft, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";

interface HeaderProps {
  title?: string;
  showBack?: boolean;
}

export function Header({ title, showBack = false }: HeaderProps) {
  const [, setLocation] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header
      className="sticky top-0 z-50 w-full h-[70px] flex items-center justify-between px-4 md:px-8"
      style={{
        background: "linear-gradient(135deg, #020964, #003375)",
        backdropFilter: "blur(15px)",
        boxShadow: "0 8px 32px rgba(0, 0, 0, 0.3)",
        borderBottom: "3px solid rgba(255, 230, 0, 1)",
      }}
      data-testid="header"
    >
      <div className="flex items-center gap-4">
        {showBack && (
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setLocation("/")}
            className="text-[#E3D095] hover:bg-white/10"
            data-testid="button-back"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
        )}

        <div className="flex items-center gap-3">
          <Link href="/">
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center cursor-pointer transition-transform hover:scale-105"
              style={{

                boxShadow: "0 8px 32px rgba(0, 0, 0, 0.3)",
                animation: "pulse 2s infinite",
              }}
              data-testid="logo-mdrrmo"
            >
              <img
                src="/logome.webp"
                alt="MDRRMO"
                className="w-14 h-14 object-contain"
              />
            </div>
          </Link>

          <div className="hidden md:block">
            <h1
              className="text-lg md:text-xl font-extrabold tracking-wide"
              style={{
                color: "#E3D095",
                textShadow: "0 2px 4px rgba(0, 0, 0, 0.3)",
              }}
              data-testid="text-header-title"
            >
              {title || "MDRRMO PIO DURAN"}
            </h1>
            <p className="text-xs text-[#E3D095]/70 hidden lg:block">
              File Inventory and Management System
            </p>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div class="text-center">
           <a href="https://mdrrmo-pioduran.vercel.app" class="gradient-btn inline-flex items-center px-6 py-2 rounded-full text-white font-semibold text-lg">
          <span class="btn-text">Go to website</span>
          <svg class="arrow-icon w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
          </svg>
        </a>
        </div>
      </div>

      <style>{`
      .gradient-btn {
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        box-shadow: 0 4px 15px rgba(118, 75, 162, 0.4);
        transition: all 0.3s ease;
        position: relative;
        overflow: hidden;
      }

      .gradient-btn:hover {
        transform: translateY(-2px);
        box-shadow: 0 6px 20px rgba(118, 75, 162, 0.6);
      }

      .gradient-btn:active {
        transform: translateY(0);
      }

      .gradient-btn::before {
        content: '';
        position: absolute;
        top: 0;
        left: -100%;
        width: 100%;
        height: 100%;
        background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
        transition: 0.5s;
      }

      .gradient-btn:hover::before {
        left: 100%;
      }

      .btn-text {
        position: relative;
        z-index: 1;
      }

      .arrow-icon {
        transition: transform 0.3s ease;
      }

      .gradient-btn:hover .arrow-icon {
        transform: translateX(3px);
      }
        @keyframes pulse {
          0% { box-shadow: 0 0 0 0 rgba(121, 101, 193, 0.4); }
          70% { box-shadow: 0 0 0 15px rgba(121, 101, 193, 0); }
          100% { box-shadow: 0 0 0 0 rgba(121, 101, 193, 0); }
        }
      `}</style>
      
    </header>
  );
}
