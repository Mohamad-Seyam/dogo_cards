import { Users, TrendingUp, BarChart3, Bell } from "lucide-react";
import MetricCard from "./MetricCard";
import AlertCard from "./AlertCard";

const SVGCard = ({ children, gradientColors, className = "" }) => (
  <div className={`relative w-[300px] h-[307px] ${className}`}>
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="346"
      height="307"
      viewBox="0 24 346 307"
      fill="none"
      className="absolute inset-0 w-full h-full"
    >
      <mask id={`path-1-inside-${Math.random()}`} fill="white">
        <path d="M299.918 259.535C324.816 259.535 345.001 279.719 345.001 304.617C345.001 329.516 324.816 349.7 299.918 349.7C275.02 349.7 254.836 329.516 254.836 304.617C254.836 279.719 275.02 259.535 299.918 259.535ZM300 0.306641C324.853 0.306646 345 20.4538 345 45.3066V197.626C345 222.479 324.853 242.626 300 242.626H284.54C259.687 242.626 239.54 262.773 239.54 287.626V304.698C239.54 329.551 219.393 349.698 194.54 349.698H45.4395C20.5866 349.698 0.439453 329.551 0.439453 304.698V45.3066C0.439463 20.4538 20.5866 0.306641 45.4395 0.306641H300Z" />
      </mask>
      <g filter={`url(#filter0_i_${Math.random()})`}>
        <path
          d="M299.918 259.535C324.816 259.535 345.001 279.719 345.001 304.617C345.001 329.516 324.816 349.7 299.918 349.7C275.02 349.7 254.836 329.516 254.836 304.617C254.836 279.719 275.02 259.535 299.918 259.535ZM300 0.306641C324.853 0.306646 345 20.4538 345 45.3066V197.626C345 222.479 324.853 242.626 300 242.626H284.54C259.687 242.626 239.54 262.773 239.54 287.626V304.698C239.54 329.551 219.393 349.698 194.54 349.698H45.4395C20.5866 349.698 0.439453 329.551 0.439453 304.698V45.3066C0.439463 20.4538 20.5866 0.306641 45.4395 0.306641H300Z"
          fill={gradientColors.from}
          fillOpacity="0.8"
        />
        <path
          d="M299.918 259.535C324.816 259.535 345.001 279.719 345.001 304.617C345.001 329.516 324.816 349.7 299.918 349.7C275.02 349.7 254.836 329.516 254.836 304.617C254.836 279.719 275.02 259.535 299.918 259.535ZM300 0.306641C324.853 0.306646 345 20.4538 345 45.3066V197.626C345 222.479 324.853 242.626 300 242.626H284.54C259.687 242.626 239.54 262.773 239.54 287.626V304.698C239.54 329.551 219.393 349.698 194.54 349.698H45.4395C20.5866 349.698 0.439453 329.551 0.439453 304.698V45.3066C0.439463 20.4538 20.5866 0.306641 45.4395 0.306641H300Z"
          fill={`url(#gradient-${Math.random()})`}
          fillOpacity="0.4"
        />
      </g>
      <g
        xmlns="http://www.w3.org/2000/svg"
        filter="url(#filter0_i_3_101)"
        class=""
      >
        <path
          d="M299.918 259.535C324.816 259.535 345.001 279.719 345.001 304.617C345.001 329.516 324.816 349.7 299.918 349.7C275.02 349.7 254.836 329.516 254.836 304.617C254.836 279.719 275.02 259.535 299.918 259.535ZM300 0.306641C324.853 0.306646 345 20.4538 345 45.3066V197.626C345 222.479 324.853 242.626 300 242.626H284.54C259.687 242.626 239.54 262.773 239.54 287.626V304.698C239.54 329.551 219.393 349.698 194.54 349.698H45.4395C20.5866 349.698 0.439453 329.551 0.439453 304.698V45.3066C0.439463 20.4538 20.5866 0.306641 45.4395 0.306641H300Z"
          fill="#0F1523"
          fill-opacity="0.53"
        />
        <path
          d="M299.918 259.535C324.816 259.535 345.001 279.719 345.001 304.617C345.001 329.516 324.816 349.7 299.918 349.7C275.02 349.7 254.836 329.516 254.836 304.617C254.836 279.719 275.02 259.535 299.918 259.535ZM300 0.306641C324.853 0.306646 345 20.4538 345 45.3066V197.626C345 222.479 324.853 242.626 300 242.626H284.54C259.687 242.626 239.54 262.773 239.54 287.626V304.698C239.54 329.551 219.393 349.698 194.54 349.698H45.4395C20.5866 349.698 0.439453 329.551 0.439453 304.698V45.3066C0.439463 20.4538 20.5866 0.306641 45.4395 0.306641H300Z"
          fill="url(#paint0_radial_3_101)"
          fill-opacity="0.25"
        />
      </g>
      <path
        d="M299.918 259.535V258.535V259.535ZM345.001 304.617H346.001H345.001ZM299.918 349.7V350.7V349.7ZM254.836 304.617H253.836H254.836ZM300 0.306641V-0.693359V0.306641ZM345 45.3066H346H345ZM300 242.626V243.626V242.626ZM239.54 287.626H238.54H239.54ZM194.54 349.698V350.698V349.698ZM0.439453 45.3066H-0.560547H0.439453ZM299.918 259.535V260.535C324.264 260.535 344.001 280.271 344.001 304.617H345.001H346.001C346.001 279.166 325.369 258.535 299.918 258.535V259.535ZM345.001 304.617H344.001C344.001 328.963 324.264 348.7 299.918 348.7V349.7V350.7C325.369 350.7 346.001 330.068 346.001 304.617H345.001ZM299.918 349.7V348.7C275.572 348.7 255.836 328.963 255.836 304.617H254.836H253.836C253.836 330.068 274.467 350.7 299.918 350.7V349.7ZM254.836 304.617H255.836C255.836 280.271 275.572 260.535 299.918 260.535V259.535V258.535C274.467 258.535 253.836 279.167 253.836 304.617H254.836ZM300 0.306641V1.30664C324.301 1.30665 344 21.0061 344 45.3066H345H346C346 19.9016 325.405 -0.693354 300 -0.693359V0.306641ZM345 45.3066H344V197.626H345H346V45.3066H345ZM345 197.626H344C344 221.926 324.301 241.626 300 241.626V242.626V243.626C325.405 243.626 346 223.031 346 197.626H345ZM300 242.626V241.626H284.54V242.626V243.626H300V242.626ZM284.54 242.626V241.626C259.135 241.626 238.54 262.221 238.54 287.626H239.54H240.54C240.54 263.325 260.24 243.626 284.54 243.626V242.626ZM239.54 287.626H238.54V304.698H239.54H240.54V287.626H239.54ZM239.54 304.698H238.54C238.54 328.999 218.841 348.698 194.54 348.698V349.698V350.698C219.945 350.698 240.54 330.103 240.54 304.698H239.54ZM194.54 349.698V348.698H45.4395V349.698V350.698H194.54V349.698ZM45.4395 349.698V348.698C21.1389 348.698 1.43945 328.999 1.43945 304.698H0.439453H-0.560547C-0.560547 330.103 20.0344 350.698 45.4395 350.698V349.698ZM0.439453 304.698H1.43945V45.3066H0.439453H-0.560547V304.698H0.439453ZM0.439453 45.3066H1.43945C1.43946 21.0061 21.1389 1.30664 45.4395 1.30664V0.306641V -0.693359C20.0344 -0.693359 -0.560536 19.9016 -0.560547 45.3066H0.439453ZM45.4395 0.306641V1.30664H300V0.306641V-0.693359H45.4395V0.306641Z"
        fill="white"
        fillOpacity="0.15"
        mask={`url(#path-1-inside-${Math.random()})`}
      />
      <path
        d="M311.65 295.179L311.466 313.583M311.65 295.179L293.246 294.995M311.65 295.179L289.964 316.435"
        stroke="white"
        strokeOpacity="0.5"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <defs xmlns="http://www.w3.org/2000/svg">
        <filter
          id="filter0_i_3_101"
          x="0.439453"
          y="0.306641"
          width="344.562"
          height="350.394"
          filterUnits="userSpaceOnUse"
          color-interpolation-filters="sRGB"
        >
          <feFlood flood-opacity="0" result="BackgroundImageFix" />
          <feBlend
            mode="normal"
            in="SourceGraphic"
            in2="BackgroundImageFix"
            result="shape"
          />
          <feColorMatrix
            in="SourceAlpha"
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
            result="hardAlpha"
          />
          <feOffset dy="1" />
          <feGaussianBlur stdDeviation="36.5" />
          <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1" />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 0.376471 0 0 0 0 0.466667 0 0 0 0 0.878431 0 0 0 1 0"
          />
          <feBlend
            mode="normal"
            in2="shape"
            result="effect1_innerShadow_3_101"
          />
        </filter>
        <radialGradient
          id="paint0_radial_3_101"
          cx="0"
          cy="0"
          r="1"
          gradientUnits="userSpaceOnUse"
          gradientTransform="translate(16.0758 23.4964) rotate(45.7994) scale(454.641 448.354)"
        >
          <stop offset="0.336538" stop-color="#3639FF" />
          <stop offset="1" stop-opacity="0" />
        </radialGradient>
      </defs>
    </svg>
    <div className="absolute inset-0 p-6 text-white flex flex-col justify-between">
      {children}
    </div>
  </div>
);

export default function DashboardGrid() {
  return (
    <div className="max-w-7xl  flex justify-center mx-auto space-y-6">
      {/* Top Row - Feature Cards */}
      <div className="inline-grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 ">
        {/* M.A.P.P Studio Card */}
        <SVGCard gradientColors={{ from: "#786aba", to: "#5e85e3" }}>
          <div className="relative z-10">
            <h3 className="text-xl font-semibold mb-2">M.A.P.P.™ Studio</h3>
            <p className="text-sm opacity-90 mb-6">
              Accelerate your Zone of Genius
            </p>
          </div>
          <img
            src="/studio.png"
            alt="App mockups"
            className="absolute bottom-4 left-4 object-contain"
          />
        </SVGCard>

        {/* Fuze AI Card */}
        <SVGCard gradientColors={{ from: "#5e85e3", to: "#00e2f2" }}>
          <div className="relative z-10">
            <h3 className="text-xl font-semibold mb-2">Fuze AI</h3>
            <p className="text-sm opacity-90 mb-6">
              Chat with our AI Conceige to discover how you can streamline your
              growth in seconds.
            </p>
          </div>
          <img
            src="/robot.png"
            alt="Report mockup"
            className="absolute bottom-4 left-4 object-contain"
          />
        </SVGCard>

        {/* Report Card */}
        <SVGCard gradientColors={{ from: "#dd2ec6", to: "#5e00da" }}>
          <div className="relative z-10">
            <h3 className="text-xl font-semibold mb-2">Report</h3>
            <p className="text-sm opacity-90 mb-6">
              Unlock Explosive Growth with AI-Powered Automation
            </p>
          </div>
          <img
            src="/robot.png"
            alt="Report mockup"
            className="absolute bottom-4 left-4 object-contain"
          />
        </SVGCard>

        <AlertCard
          alerts={[
            {
              icon: Bell,
              iconColor: "#ff9b43",
              title: "Welcome to enfusionize",
              description: "Successfully signed as irinel@enfusionize.com",
              time: "1m"
            },
            {
              icon: TrendingUp,
              iconColor: "#00e2f2",
              title: "Social Buzz",
              description: "Brand mentions surging on social media. Engage with customers.",
              time: "2m"
            },
            {
              icon: BarChart3,
              iconColor: "#ff3eab",
              title: "Conversion Dip",
              description: "Conversion rates have dropped significantly. Investigate now.",
              time: "5m"
            },
            {
              icon: Users,
              iconColor: "#95d1ff",
              title: "New Users",
              description: "245 new users registered in the last hour",
              time: "10m"
            },
            {
              icon: Bell,
              iconColor: "#786aba",
              title: "System Update",
              description: "Maintenance scheduled for tonight at 2:00 AM EST",
              time: "1h"
            }
          ]}
        />
        {/* </div> */}

        {/* Bottom Row - Metrics Cards */}
        <MetricCard
          icon={Users}
          mainValue="12,345"
          label="Active users"
          secondaryValue="5.2%"
          accentColor="#a2bbff"
        />

        <MetricCard
          mainValue="$45,678"
          label="Revenue Generated"
          secondaryValue="$5,678"
          accentColor="#00e2f2"
          chartPath="M0,40 Q50,20 100,30 T200,25"
          showDropdown={true}
        />

        <MetricCard
          mainValue="12.5%"
          label="Conversation Rate"
          secondaryValue="2.3%"
          accentColor="#ff3eab"
          chartPath="M0,35 Q50,25 100,40 T200,30"
        />

        <MetricCard
          mainValue="23.8"
          label="Growth Rate"
          secondaryValue="$5,678"
          accentColor="#95d1ff"
          chartPath="M0,45 Q50,35 100,25 T200,20"
        />
      </div>
    </div>
  );
}
