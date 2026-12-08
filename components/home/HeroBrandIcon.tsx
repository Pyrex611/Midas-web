export default function HeroBrandIcon() {
  return (
    <div className="w-full max-w-[360px] sm:max-w-[420px] aspect-square flex items-center justify-center relative select-none">
      {/* Soft Ambient Radial Backing Glow */}
      <div 
        className="absolute inset-0 bg-gradient-to-tr from-purple-200/30 to-amber-200/20 rounded-full blur-3xl -z-10 pointer-events-none" 
        aria-hidden="true" 
      />

      <svg 
        className="w-full h-full cursor-pointer filter drop-shadow-sm transition-all" 
        viewBox="0 0 100 100"
        role="img"
        aria-label="MIDAS Interactive Deliverability Shield Brandmark"
      >
        {/* Speech Bubble Body: Blue default, turns Gold on hover (No scaling) */}
        <path 
          className="bubble-shape" 
          d="M28,20 H72 C80.8,20 88,27.2 88,36 V62 C88,70.8 80.8,78 72,78 H38 L22,90 V78 C15.4,78 10,72.6 10,66 V36 C10,27.2 17.2,20 26,20 Z" 
        />
        
        {/* Individual RGB Status Nodes: Each turns Gold independently on hover (No scaling) */}
        <circle 
          className="rgb-dot" 
          cx="36" 
          cy="49" 
          r="6" 
          fill="#EF4444"
          aria-label="Circuit Breaker and Quarantine Protection Node"
        >
          <title>Red: Circuit Breaker and Quarantine Protection</title>
        </circle>
        
        <circle 
          className="rgb-dot" 
          cx="50" 
          cy="49" 
          r="6" 
          fill="#10B981"
          aria-label="Mailbox Warmup and Inbox Placement Node"
        >
          <title>Green: Mailbox Warmup and Inbox Placement</title>
        </circle>
        
        <circle 
          className="rgb-dot" 
          cx="64" 
          cy="49" 
          r="6" 
          fill="#3B82F6"
          aria-label="Conversational Intent and Auto-Response Node"
        >
          <title>Blue: Conversational Intent and Auto-Response</title>
        </circle>
      </svg>
    </div>
  );
}