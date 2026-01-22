export default function PositionsPage() {
  const positions = [
    {
      title: "Director of Vibes",
      description: "Maintain the cultural tone. Ensure all communications reflect peak company energy.",
      requirements: ["Understanding of on-chain culture", "Ability to detect narrative shifts", "Professional shitposting skills"]
    },
    {
      title: "Senior Narrative Engineer",
      description: "Craft and deploy stories that shape market perception. Make belief tangible.",
      requirements: ["Track record in memetic warfare", "Understanding of market psychology", "Proven ability to make people care"]
    },
    {
      title: "Head of Liquidity",
      description: "Ensure the treasury stays deep and the market stays liquid.",
      requirements: ["DeFi expertise", "Risk management experience", "Comfortable making high-stakes decisions"]
    },
    {
      title: "Junior Bag Holder",
      description: "Entry-level position. Learn the fundamentals of diamond hands and strategic patience.",
      requirements: ["Ability to hold through volatility", "Understanding that time > timing", "Unshakeable conviction in the mission"]
    },
    {
      title: "Chief Transparency Officer",
      description: "Make everything visible. No secrets, no surprises, just radically honest operations.",
      requirements: ["On-chain accounting experience", "Commitment to full disclosure", "Comfortable with public scrutiny"]
    },
    {
      title: "Community Governance Lead",
      description: "Facilitate shareholder decisions. Democracy in action, on-chain.",
      requirements: ["Experience in DAO operations", "Conflict resolution skills", "Belief in decentralized decision-making"]
    }
  ];

  return (
    <main className="min-h-screen bg-[#0d0d0df2] py-16">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-2xl font-bold text-white mb-4 text-center">Open Positions</h1>
        <p className="text-gray-500 text-xs text-center mb-12">
          COMPANY is hiring believers. Compensation in tokens, reputation, and narrative equity.
        </p>
        
        <div className="space-y-6">
          {positions.map((position, index) => (
            <div key={index} className="border border-gray-800/50 bg-black/20 p-6 rounded">
              <h2 className="text-white font-semibold text-sm mb-3">{position.title}</h2>
              <p className="text-gray-400 text-xs mb-4">{position.description}</p>
              <div>
                <p className="text-gray-500 text-[10px] mb-2 uppercase tracking-wider">Requirements:</p>
                <ul className="space-y-1">
                  {position.requirements.map((req, reqIndex) => (
                    <li key={reqIndex} className="text-gray-500 text-[10px]">• {req}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-gray-500 text-xs mb-2">Interested?</p>
          <p className="text-gray-400 text-[10px]">
            COMPANY doesn't do traditional applications. Prove your value on-chain or in public discourse.
          </p>
        </div>
      </div>
    </main>
  );
}
