import asyncio
import random
from typing import Dict, Any

class ICUAgent:
    """
    Autonomous ICU Monitoring Agent.
    Monitors live streaming vitals and orchestrates rapid response.
    """
    def __init__(self, agent_id: str = "icu-prime-01"):
        self.agent_id = agent_id
        self.memory = []
        
    async def monitor_stream(self, bed_id: str, vitals_stream: iter):
        """Monitors a real-time stream of vitals."""
        print(f"[{self.agent_id}] Initiating autonomous monitoring for {bed_id}")
        
        async for vitals in vitals_stream:
            analysis = await self._analyze_vitals(vitals)
            
            if analysis['critical']:
                await self._trigger_rapid_response(bed_id, analysis)
                
    async def _analyze_vitals(self, vitals: Dict[str, Any]) -> Dict[str, Any]:
        """Runs fast inference on streaming data."""
        # Simulated risk calculation
        risk_score = random.random()
        critical = risk_score > 0.95
        
        return {
            "critical": critical,
            "risk_score": risk_score,
            "anomalies": ["SpO2 dropping"] if critical else []
        }
        
    async def _trigger_rapid_response(self, bed_id: str, analysis: dict):
        print(f"🚨 [CRITICAL ALERT] ICU Agent {self.agent_id} detected anomaly in {bed_id}")
        print(f"Initiating autonomous Rapid Response Protocol. Risk Score: {analysis['risk_score']}")
        # In production: Fire Kafka event -> PagerDuty/Twilio -> Flash physical lights in ICU
