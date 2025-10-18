import { Check } from "lucide-react";
import Image from "next/image";

export default function ProgramFitSection() {
  const benefits = [
    "You feel stuck in a job that no longer gives you meaning or joy?",
    "You are dreaming of starting your own business — with more freedom over how, when, and where you work?",
    "You have plenty of ideas (or none at all) and don't know where to begin?",
    "You want to create something that truly reflects your values, preferences, and personality?",
    "You are looking for a path that keeps you inspired and committed long-term — not just another short-lived project?"
  ];

  return (
    <section className="min-h-screen flex flex-col lg:flex-row">
      {/* Left side - Forest image */}
      <div className="lg:w-1/2 relative min-h-[50vh] lg:min-h-screen">
        <div className="absolute inset-0 bg-gradient-to-r from-green-900/20 to-green-600/20">
          <div 
            className="w-full h-full bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 600'%3E%3Cdefs%3E%3ClinearGradient id='forest' x1='0%25' y1='0%25' x2='100%25' y2='100%25'%3E%3Cstop offset='0%25' style='stop-color:%23064e3b;stop-opacity:1' /%3E%3Cstop offset='50%25' style='stop-color:%23065f46;stop-opacity:1' /%3E%3Cstop offset='100%25' style='stop-color:%23047857;stop-opacity:1' /%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='800' height='600' fill='url(%23forest)'/%3E%3Cg opacity='0.3'%3E%3Cpolygon points='100,500 150,300 200,500' fill='%23022c22'/%3E%3Cpolygon points='180,500 230,250 280,500' fill='%23022c22'/%3E%3Cpolygon points='260,500 310,200 360,500' fill='%23022c22'/%3E%3Cpolygon points='340,500 390,280 440,500' fill='%23022c22'/%3E%3Cpolygon points='420,500 470,220 520,500' fill='%23022c22'/%3E%3Cpolygon points='500,500 550,300 600,500' fill='%23022c22'/%3E%3Cpolygon points='580,500 630,180 680,500' fill='%23022c22'/%3E%3C/g%3E%3Cg opacity='0.4'%3E%3Cpolygon points='50,500 100,350 150,500' fill='%23064e3b'/%3E%3Cpolygon points='130,500 180,280 230,500' fill='%23064e3b'/%3E%3Cpolygon points='210,500 260,320 310,500' fill='%23064e3b'/%3E%3Cpolygon points='290,500 340,240 390,500' fill='%23064e3b'/%3E%3Cpolygon points='370,500 420,300 470,500' fill='%23064e3b'/%3E%3Cpolygon points='450,500 500,260 550,500' fill='%23064e3b'/%3E%3Cpolygon points='530,500 580,320 630,500' fill='%23064e3b'/%3E%3Cpolygon points='610,500 660,200 710,500' fill='%23064e3b'/%3E%3C/g%3E%3Cg opacity='0.2'%3E%3Ccircle cx='200' cy='100' r='30' fill='%23f3f4f6'/%3E%3Ccircle cx='350' cy='80' r='25' fill='%23f3f4f6'/%3E%3Ccircle cx='500' cy='120' r='35' fill='%23f3f4f6'/%3E%3Ccircle cx='600' cy='90' r='20' fill='%23f3f4f6'/%3E%3C/g%3E%3C/svg%3E")`
            }}
          />
        </div>
      </div>

      {/* Right side - Content */}
      <div className="lg:w-1/2 bg-gray-50 flex items-center justify-center p-8 lg:p-16">
        <div className="max-w-2xl w-full">
          <h2 className="text-4xl lg:text-5xl font-light text-gray-900 mb-12 leading-tight">
            This program could be a great
            <br />
            fit for you if...
          </h2>

          <div className="space-y-8 mb-12">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-start gap-4">
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-red-500 flex items-center justify-center mt-1">
                  <Check className="w-4 h-4 text-white stroke-[3]" />
                </div>
                <p className="text-gray-700 text-lg leading-relaxed">
                  {benefit}
                </p>
              </div>
            ))}
          </div>

          <div className="mb-12">
            <p className="text-gray-800 text-lg leading-relaxed font-medium">
              Together, we'll explore and shape the business that's truly meant for 
              you — built from your personality, strengths, and values, from A to Z.
            </p>
          </div>

          <button className="bg-red-500 hover:bg-red-600 text-white font-semibold px-8 py-4 rounded-lg text-lg transition-colors duration-200 shadow-lg hover:shadow-xl">
            Book your free clarity call
          </button>
        </div>
      </div>
    </section>
  );
}