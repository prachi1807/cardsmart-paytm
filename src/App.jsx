import React, { useState, useEffect } from 'react';
import { 
  CheckCircle2, ShieldCheck, CreditCard, PieChart, Scan, Gift, 
  Sparkles, ChevronRight, X, Landmark, Utensils, Plane, ShoppingBag, 
  Smartphone, Bell, ArrowRight, Lock, ArrowDownToLine, Receipt, Loader2
} from 'lucide-react';

const PAYTM_LIGHT_BLUE = "#00baf2";
const PAYTM_DARK_BLUE = "#012b72";

export default function CardSmartApp() {
  const [activeTab, setActiveTab] = useState('billpay');
  const [aaModalState, setAaModalState] = useState('closed'); // 'closed', 'intro', 'otp', 'success'
  const [otp, setOtp] = useState(['', '', '', '']);

  // Tab Navigation configuration
  const tabs = [
    { id: 'billpay', label: 'Bill Pay', icon: Receipt },
    { id: 'dashboard', label: 'Analytics', icon: PieChart },
    { id: 'checkout', label: 'Scan & Pay', icon: Scan },
    { id: 'rewards', label: 'Rewards', icon: Gift },
  ];

  // Helper to handle OTP input mock
  const handleOtpChange = (index, value) => {
    if (value.length > 1) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    if (index < 3 && value) {
      document.getElementById(`otp-${index + 1}`)?.focus();
    }
  };

  return (
    <div className="min-h-screen bg-slate-200 flex items-center justify-center p-4 font-sans">
      {/* Mobile Device Mockup Container */}
      <div className="w-full max-w-[390px] h-[844px] bg-gray-50 rounded-[3rem] shadow-2xl overflow-hidden border-[12px] border-gray-900 relative flex flex-col">
        
        {/* Status Bar Mock */}
        <div className="h-7 w-full bg-white flex justify-between items-center px-6 text-[10px] font-medium z-20">
          <span>9:41</span>
          <div className="flex gap-1.5 items-center">
            <div className="w-4 h-2.5 border border-black rounded-[3px] p-[1px]">
              <div className="w-full h-full bg-black rounded-[1px]" />
            </div>
          </div>
        </div>

        {/* Top Header */}
        <header className="bg-white px-4 py-3 flex items-center justify-between shadow-sm z-10 sticky top-0">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-[#012b72] flex items-center justify-center text-white font-bold text-sm">
              P
            </div>
            <div>
              <h1 className="text-sm font-bold text-[#012b72] leading-tight">CardSmart</h1>
              <p className="text-[10px] text-gray-500 font-medium">by Paytm</p>
            </div>
          </div>
          <Bell className="w-5 h-5 text-gray-600" />
        </header>

        {/* Scrollable Content Area */}
        <main className="flex-1 overflow-y-auto pb-24 relative hide-scrollbar">
          {activeTab === 'billpay' && <BillPayView openAA={() => setAaModalState('intro')} />}
          {activeTab === 'dashboard' && <DashboardView />}
          {activeTab === 'checkout' && <CheckoutView />}
          {activeTab === 'rewards' && <RewardsView />}
        </main>

        {/* Bottom Navigation */}
        <nav className="absolute bottom-0 w-full bg-white border-t border-gray-200 pb-6 pt-2 px-4 flex justify-between items-center z-10">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button 
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex flex-col items-center justify-center w-16 gap-1 transition-colors ${isActive ? 'text-[#012b72]' : 'text-gray-400'}`}
              >
                <div className={`p-1.5 rounded-xl ${isActive ? 'bg-blue-50' : 'bg-transparent'}`}>
                  <Icon className="w-5 h-5" strokeWidth={isActive ? 2.5 : 2} />
                </div>
                <span className={`text-[10px] font-semibold ${isActive ? 'text-[#012b72]' : 'text-gray-500'}`}>
                  {tab.label}
                </span>
              </button>
            )
          })}
        </nav>

        {/* Account Aggregator (AA) Consent Modal */}
        {aaModalState !== 'closed' && (
          <div className="absolute inset-0 z-50 bg-black/60 flex items-end justify-center transition-opacity">
            <div className="bg-white w-full rounded-t-3xl p-6 shadow-2xl animate-slide-up relative flex flex-col max-h-[90%]">
              <button 
                onClick={() => setAaModalState('closed')}
                className="absolute top-4 right-4 p-2 bg-gray-100 rounded-full text-gray-600"
              >
                <X className="w-4 h-4" />
              </button>

              {aaModalState === 'intro' && (
                <div className="space-y-5 pt-2">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-2">
                    <ShieldCheck className="w-6 h-6 text-[#00baf2]" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-gray-900 mb-1">RBI Account Aggregator</h2>
                    <p className="text-sm text-gray-500">Securely link your bank accounts to enable CardSmart Analytics.</p>
                  </div>
                  
                  <div className="bg-blue-50/50 rounded-xl p-4 border border-blue-100 space-y-3">
                    <div className="flex gap-3">
                      <CheckCircle2 className="w-5 h-5 text-[#00baf2] shrink-0" />
                      <p className="text-xs text-gray-700">Fetch active credit cards & monthly statements automatically.</p>
                    </div>
                    <div className="flex gap-3">
                      <CheckCircle2 className="w-5 h-5 text-[#00baf2] shrink-0" />
                      <p className="text-xs text-gray-700">Read-only access. We cannot make transactions.</p>
                    </div>
                    <div className="flex gap-3">
                      <CheckCircle2 className="w-5 h-5 text-[#00baf2] shrink-0" />
                      <p className="text-xs text-gray-700">Consent can be revoked anytime.</p>
                    </div>
                  </div>

                  <button 
                    onClick={() => setAaModalState('otp')}
                    className="w-full bg-[#012b72] text-white rounded-xl py-3.5 font-bold mt-4 shadow-lg shadow-blue-900/20 active:scale-[0.98] transition-all"
                  >
                    Agree & Continue
                  </button>
                  <p className="text-[10px] text-center text-gray-400">Powered by Sahamati AA framework</p>
                </div>
              )}

              {aaModalState === 'otp' && (
                <div className="space-y-6 pt-4 text-center">
                  <Lock className="w-10 h-10 text-[#012b72] mx-auto" />
                  <div>
                    <h2 className="text-xl font-bold text-gray-900 mb-2">Verify via OTP</h2>
                    <p className="text-sm text-gray-500">Enter the 4-digit code sent to +91-9876543210</p>
                  </div>
                  <div className="flex justify-center gap-3 my-6">
                    {otp.map((digit, i) => (
                      <input
                        key={i}
                        id={`otp-${i}`}
                        type="text"
                        maxLength={1}
                        value={digit}
                        onChange={(e) => handleOtpChange(i, e.target.value)}
                        className="w-12 h-14 bg-gray-100 border-2 border-gray-200 rounded-xl text-center text-xl font-bold focus:border-[#00baf2] focus:bg-white outline-none transition-all"
                      />
                    ))}
                  </div>
                  <button 
                    onClick={() => setAaModalState('success')}
                    className="w-full bg-[#012b72] text-white rounded-xl py-3.5 font-bold shadow-lg shadow-blue-900/20"
                  >
                    Verify & Link Accounts
                  </button>
                </div>
              )}

              {aaModalState === 'success' && (
                <div className="space-y-5 pt-6 text-center pb-4">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 className="w-8 h-8 text-green-500" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-1">Accounts Linked!</h2>
                  <p className="text-sm text-gray-500 px-4">Your SBI and HDFC credit cards are now securely synced with CardSmart.</p>
                  
                  <div className="pt-6">
                    <button 
                      onClick={() => {
                        setAaModalState('closed');
                        setActiveTab('dashboard'); // Redirect to dashboard after success
                      }}
                      className="w-full bg-[#00baf2] text-white rounded-xl py-3.5 font-bold shadow-lg shadow-blue-400/30"
                    >
                      View Unified Dashboard
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

// ----------------------------------------------------------------------
// VIEW 1: BILL PAY & CONTEXTUAL PROMPT
// ----------------------------------------------------------------------
function BillPayView({ openAA }) {
  return (
    <div className="p-4 space-y-6 animate-fade-in">
      {/* Success Header */}
      <div className="bg-white rounded-2xl p-6 shadow-sm flex flex-col items-center text-center mt-2 border border-gray-100">
        <div className="w-14 h-14 bg-green-100 text-green-500 rounded-full flex items-center justify-center mb-4">
          <CheckCircle2 className="w-7 h-7" />
        </div>
        <h2 className="text-2xl font-black text-gray-900 mb-1">₹15,000</h2>
        <p className="text-sm text-gray-500 font-medium mb-4">Paid to SBI Card ending in 4521</p>
        <div className="px-4 py-1.5 bg-gray-100 rounded-full text-xs font-semibold text-gray-600">
          Ref: UPI/2026/394857201
        </div>
      </div>

      {/* Contextual Bill-Pay Prompt (V1 Core Feature) */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#012b72] to-blue-800 p-5 shadow-lg border border-blue-700/50">
        <div className="absolute top-0 right-0 -mr-4 -mt-4 opacity-10">
          <CreditCard className="w-32 h-32" />
        </div>
        <div className="relative z-10 flex flex-col gap-3 text-left">
          <div className="flex items-center gap-2 text-[#00baf2]">
            <Sparkles className="w-5 h-5" />
            <span className="text-xs font-bold uppercase tracking-wider">Smart Insight</span>
          </div>
          <h3 className="text-lg font-bold text-white leading-tight">
            See how close you are to your next SBI milestone.
          </h3>
          <p className="text-sm text-blue-100 mb-2">
            Link via Account Aggregator to track hidden rewards, track card spends, and optimize fee waivers.
          </p>
          <button 
            onClick={openAA}
            className="flex items-center justify-between w-full bg-white text-[#012b72] rounded-xl px-4 py-3 font-bold hover:bg-blue-50 transition-colors"
          >
            <span>Link via Account Aggregator</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Standard Promos */}
      <div className="grid grid-cols-2 gap-3 mt-4">
         <div className="bg-white rounded-xl p-3 shadow-sm border border-gray-100 flex items-center gap-3">
            <div className="bg-orange-100 p-2 rounded-lg"><Utensils className="w-4 h-4 text-orange-600"/></div>
            <div className="text-xs font-bold">Zomato Pro</div>
         </div>
         <div className="bg-white rounded-xl p-3 shadow-sm border border-gray-100 flex items-center gap-3">
            <div className="bg-purple-100 p-2 rounded-lg"><Plane className="w-4 h-4 text-purple-600"/></div>
            <div className="text-xs font-bold">MakeMyTrip</div>
         </div>
      </div>
    </div>
  );
}

// ----------------------------------------------------------------------
// VIEW 2: UNIFIED DASHBOARD & MILESTONES
// ----------------------------------------------------------------------
function DashboardView() {
  return (
    <div className="p-4 space-y-5 pb-8 animate-fade-in bg-gray-50">
      
      {/* Unified Utilization Card */}
      <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="text-sm font-bold text-gray-500">Total Credit Utilization</h3>
            <div className="flex items-baseline gap-1 mt-1">
              <span className="text-2xl font-black text-gray-900">₹45,000</span>
              <span className="text-sm font-medium text-gray-400">/ ₹1,50,000</span>
            </div>
          </div>
          <div className="bg-blue-50 text-[#012b72] px-2 py-1 rounded-md text-[10px] font-bold">
            30% Used
          </div>
        </div>
        
        {/* Progress Bar */}
        <div className="w-full h-2.5 bg-gray-100 rounded-full overflow-hidden mb-2">
          <div className="h-full bg-[#00baf2] rounded-full w-[30%] shadow-[inset_0_2px_4px_rgba(0,0,0,0.1)]"></div>
        </div>
        <p className="text-[10px] text-gray-400 font-medium">Safe utilization zone (Recommended &lt; 30%)</p>
      </div>

      {/* Category Spend Breakdown (Visual) */}
      <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
        <h3 className="text-sm font-bold text-gray-800 mb-4">Category Spend (All Cards)</h3>
        
        {/* Stacked Bar */}
        <div className="w-full h-5 rounded-full flex overflow-hidden mb-4 shadow-sm">
          <div className="bg-[#012b72] w-[45%] h-full flex items-center justify-center text-[8px] text-white font-bold">45%</div>
          <div className="bg-[#00baf2] w-[35%] h-full flex items-center justify-center text-[8px] text-white font-bold">35%</div>
          <div className="bg-orange-400 w-[20%] h-full flex items-center justify-center text-[8px] text-white font-bold">20%</div>
        </div>

        {/* Legend */}
        <div className="grid grid-cols-3 gap-2">
          <div className="flex flex-col items-center p-2 rounded-lg bg-gray-50">
            <Plane className="w-4 h-4 text-[#012b72] mb-1" />
            <span className="text-[10px] font-bold text-gray-700">Travel</span>
            <span className="text-[10px] text-gray-500">₹20.2k</span>
          </div>
          <div className="flex flex-col items-center p-2 rounded-lg bg-gray-50">
            <Utensils className="w-4 h-4 text-[#00baf2] mb-1" />
            <span className="text-[10px] font-bold text-gray-700">Dining</span>
            <span className="text-[10px] text-gray-500">₹15.7k</span>
          </div>
          <div className="flex flex-col items-center p-2 rounded-lg bg-gray-50">
            <ShoppingBag className="w-4 h-4 text-orange-400 mb-1" />
            <span className="text-[10px] font-bold text-gray-700">Shopping</span>
            <span className="text-[10px] text-gray-500">₹9.0k</span>
          </div>
        </div>
      </div>

      {/* Milestone & Fee-Waiver Tracker */}
      <div>
        <div className="flex items-center gap-2 mb-3 px-1">
          <Landmark className="w-4 h-4 text-gray-600" />
          <h3 className="text-sm font-bold text-gray-800">Actionable Milestones</h3>
        </div>
        
        <div className="space-y-3">
          {/* Milestone 1: HDFC */}
          <div className="bg-white rounded-2xl p-4 shadow-sm border-l-4 border-l-[#00baf2] border-y border-r border-gray-100 relative overflow-hidden">
            <div className="flex justify-between items-start mb-2">
              <div className="flex items-center gap-2">
                <div className="bg-gray-100 px-2 py-1 rounded text-[10px] font-bold text-gray-600">HDFC Regalia</div>
              </div>
              <span className="text-[10px] bg-red-50 text-red-600 font-bold px-2 py-0.5 rounded-full">Exp. Nov 30</span>
            </div>
            <h4 className="text-sm font-bold text-gray-900 mb-1 leading-tight">
              Spend ₹2,000 more to unlock Domestic Lounge Access
            </h4>
            
            <div className="flex items-center justify-between text-[10px] text-gray-500 mb-1.5 mt-3 font-semibold">
              <span>₹48,000 spent</span>
              <span>₹50,000 target</span>
            </div>
            <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
              <div className="h-full bg-[#00baf2] rounded-full w-[96%]"></div>
            </div>
          </div>

          {/* Milestone 2: SBI */}
          <div className="bg-white rounded-2xl p-4 shadow-sm border-l-4 border-l-orange-400 border-y border-r border-gray-100">
            <div className="flex justify-between items-start mb-2">
              <div className="flex items-center gap-2">
                <div className="bg-gray-100 px-2 py-1 rounded text-[10px] font-bold text-gray-600">SBI SimplyCLICK</div>
              </div>
            </div>
            <h4 className="text-sm font-bold text-gray-900 mb-1 leading-tight">
              ₹5,000 short of Annual Fee Waiver (Save ₹499)
            </h4>
            
            <div className="flex items-center justify-between text-[10px] text-gray-500 mb-1.5 mt-3 font-semibold">
              <span>₹95,000 spent</span>
              <span>₹1,00,000 target</span>
            </div>
            <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
              <div className="h-full bg-orange-400 rounded-full w-[95%]"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ----------------------------------------------------------------------
// VIEW 3: DYNAMIC CHECKOUT WIDGET
// ----------------------------------------------------------------------
function CheckoutView() {
  const [paymentStatus, setPaymentStatus] = useState('idle'); // 'idle' | 'processing' | 'success'

  const handlePayment = () => {
    setPaymentStatus('processing');
    
    // Simulate network delay for 2 seconds, then show success
    setTimeout(() => {
      setPaymentStatus('success');
      
      // Reset back to idle after 3 seconds of showing success
      setTimeout(() => {
        setPaymentStatus('idle');
      }, 3000);
    }, 2000);
  };

  return (
    <div className="h-full bg-gray-900 flex flex-col animate-fade-in relative text-white overflow-y-auto pb-28">
      {/* Mock Camera View */}
      <div className="absolute inset-0 opacity-20 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-gray-700 via-gray-900 to-black pointer-events-none"></div>
      
      {/* Processing Overlay */}
      {paymentStatus === 'processing' && (
        <div className="absolute inset-0 z-50 bg-gray-900 flex flex-col items-center justify-center text-white pb-20">
          <Loader2 className="w-16 h-16 animate-spin text-[#00baf2] mb-6" />
          <p className="text-lg font-medium">Processing Payment...</p>
          <p className="text-sm text-slate-400 mt-2">Please do not press back or close</p>
        </div>
      )}

      {/* Success Overlay */}
      {paymentStatus === 'success' && (
        <div className="absolute inset-0 z-50 bg-[#00baf2] flex flex-col items-center justify-center text-white pb-20">
          <div className="bg-white rounded-full p-2 mb-6">
            <CheckCircle2 className="w-20 h-20 text-[#00baf2]" />
          </div>
          <h2 className="text-4xl font-extrabold mb-2">₹2,500</h2>
          <p className="text-lg opacity-90 mb-1">Paid Successfully to</p>
          <p className="text-2xl font-bold">Mainland China</p>
          <p className="text-sm opacity-80 mt-8">Ref No: {Math.floor(Math.random() * 10000000000)}</p>
        </div>
      )}

      <div className="relative z-10 flex-1 flex flex-col pt-8">
        
        {/* Merchant Info */}
        <div className="flex flex-col items-center mt-6">
          <div className="w-16 h-16 rounded-full border border-slate-600 flex items-center justify-center mb-3">
            <Utensils className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-xl font-bold text-white">Mainland China</h2>
          <p className="text-sm text-slate-300">Restaurant • Bangalore</p>
        </div>

        {/* Amount Input Mock */}
        <div className="flex flex-col items-center justify-center mb-auto">
          <div className="flex items-center gap-1 text-[#00baf2]">
            <span className="text-3xl font-medium mt-1">₹</span>
            <span className="text-6xl font-bold tracking-tight">2,500</span>
          </div>
        </div>

        {/* Bottom Payment Sheet */}
        <div className="bg-white rounded-t-[2rem] p-5 pb-8 text-gray-900 shadow-[0_-10px_40px_rgba(0,0,0,0.3)] flex flex-col mt-auto">
          
          {/* Dynamic AI Checkout Widget (V2 Feature) */}
          <div className="bg-gradient-to-r from-blue-50 to-[#e6f8ff] border border-[#00baf2]/30 rounded-xl p-3 mb-4 shadow-sm relative overflow-hidden flex gap-3 items-center">
            <div className="absolute top-0 right-0 p-2 opacity-10">
              <Sparkles className="w-10 h-10 text-[#00baf2]" />
            </div>
            
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#012b72] to-[#00baf2] flex items-center justify-center shrink-0 shadow-md">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            
            <div className="flex-1">
              <p className="text-[10px] font-bold text-[#012b72] uppercase tracking-wider mb-0.5">CardSmart AI</p>
              <p className="text-xs font-semibold text-gray-800 leading-snug">
                Pay with <span className="font-bold text-[#012b72]">SBI RuPay Card</span> to get <span className="text-green-600 font-bold bg-green-100 px-1 rounded">5% cashback</span> on dining.
              </p>
            </div>
          </div>

          {/* Payment Method Selector */}
          <div className="flex items-center justify-between border-b border-gray-100 pb-4 mb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-6 bg-[#012b72] rounded text-white text-[8px] font-bold flex items-center justify-center border border-gray-200">SBI</div>
              <div>
                <p className="text-sm font-bold">SBI RuPay Credit Card</p>
                <p className="text-[10px] text-gray-500">XX4521 • UPI Enabled</p>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </div>

          {/* CTA */}
          <button 
            onClick={handlePayment}
            className="w-full bg-[#012b72] text-white rounded-xl py-4 font-bold text-lg shadow-lg shadow-[#012b72]/20 flex items-center justify-center gap-2 transition-transform active:scale-95"
          >
            Pay ₹2,500
          </button>
          
        </div>
      </div>
    </div>
  );
}

// ----------------------------------------------------------------------
// VIEW 4: INTELLIGENT REWARD LIQUIDATION
// ----------------------------------------------------------------------
function RewardsView() {
  const [conversionStatus, setConversionStatus] = useState('idle'); // 'idle' | 'processing' | 'success'

  const handleConvert = () => {
    setConversionStatus('processing');
    
    // Simulate API call to bank partners
    setTimeout(() => {
      setConversionStatus('success');
    }, 2000);
  };

  return (
    <div className="p-4 space-y-5 animate-fade-in bg-gray-50 relative min-h-full">
      
      {/* Processing Overlay */}
      {conversionStatus === 'processing' && (
        <div className="absolute inset-0 z-50 bg-gray-50 flex flex-col items-center justify-center text-[#012b72]">
          <Loader2 className="w-16 h-16 animate-spin text-[#00baf2] mb-6" />
          <p className="text-lg font-bold">Converting Points...</p>
          <p className="text-sm text-gray-500 mt-2">Securely communicating with issuers</p>
        </div>
      )}

      {/* Success Overlay */}
      {conversionStatus === 'success' && (
        <div className="absolute inset-0 z-50 bg-white flex flex-col items-center justify-center text-center px-4 animate-fade-in">
          <div className="bg-green-100 rounded-full p-4 mb-6">
            <CheckCircle2 className="w-16 h-16 text-green-500" />
          </div>
          <h2 className="text-3xl font-extrabold text-gray-900 mb-2">₹550 Added!</h2>
          <p className="text-gray-600 mb-8 px-4 text-sm font-medium">
            5,500 points were successfully converted into Paytm Balance.
          </p>
          
          <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 w-full mb-8 shadow-sm">
            <div className="flex justify-between items-center mb-3">
              <span className="text-sm text-gray-500 font-medium">Updated Wallet Balance</span>
              <span className="text-lg font-bold text-gray-900">₹1,250</span>
            </div>
            <div className="h-px bg-gray-200 w-full mb-3" />
            <div className="flex justify-between items-center text-sm">
              <span className="text-gray-500">Transaction ID</span>
              <span className="font-medium text-gray-900">{Math.floor(Math.random() * 10000000000)}</span>
            </div>
          </div>

          <button 
            onClick={() => setConversionStatus('idle')}
            className="w-full bg-[#012b72] text-white rounded-xl py-3.5 font-bold shadow-lg shadow-blue-900/20 active:scale-[0.98] transition-all"
          >
            Back to Rewards
          </button>
        </div>
      )}

      {/* Header Banner */}
      <div className="bg-gradient-to-br from-[#012b72] to-[#001740] rounded-2xl p-5 text-white shadow-lg relative overflow-hidden">
        <div className="absolute -right-4 -bottom-4 opacity-20">
          <Gift className="w-32 h-32" />
        </div>
        <div className="relative z-10">
          <p className="text-xs font-bold text-blue-200 uppercase tracking-widest mb-1 flex items-center gap-1">
            <Sparkles className="w-3 h-3" /> CardSmart Pool
          </p>
          <h1 className="text-5xl font-extrabold mt-2 mb-1 text-white">5,500</h1>
          <p className="text-sm text-blue-100">Total Points Across All Cards</p>
        </div>
      </div>

      {/* Points Breakdown */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="px-4 py-3 bg-gray-50 border-b border-gray-100">
          <h3 className="text-xs font-bold text-gray-500 uppercase">Points Breakdown</h3>
        </div>
        
        <div className="p-4 space-y-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded bg-blue-50 text-[#012b72] font-bold text-[10px] flex items-center justify-center border border-blue-100">
                HDFC
              </div>
              <div>
                <p className="text-sm font-bold text-gray-900">HDFC Regalia</p>
                <p className="text-[10px] text-gray-500">Expiring: 200 pts in 30 days</p>
              </div>
            </div>
            <span className="text-sm font-bold">4,000 pts</span>
          </div>
          
          <div className="h-px bg-gray-100 w-full" />
          
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded bg-gray-100 text-gray-700 font-bold text-[10px] flex items-center justify-center border border-gray-200">
                SBI
              </div>
              <div>
                <p className="text-sm font-bold text-gray-900">SBI SimplyCLICK</p>
                <p className="text-[10px] text-gray-500">No immediate expiry</p>
              </div>
            </div>
            <span className="text-sm font-bold">1,500 pts</span>
          </div>
        </div>
      </div>

      {/* Liquidation Action (V3 Feature Preview) */}
      <div className="bg-white rounded-2xl p-5 shadow-md border-2 border-[#00baf2]/20 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#012b72] to-[#00baf2]"></div>
        
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="bg-[#00baf2]/10 p-2 rounded-lg">
              <ArrowDownToLine className="w-5 h-5 text-[#00baf2]" />
            </div>
            <h3 className="font-bold text-gray-900">Convert to Wallet</h3>
          </div>
          <span className="text-xs font-semibold bg-green-100 text-green-700 px-2 py-1 rounded-full">Instant</span>
        </div>

        <p className="text-xs text-gray-600 mb-4 font-medium leading-relaxed">
          Liquidate your idle reward points into Paytm Balance. Use it anywhere UPI is accepted.
          <br/><span className="text-gray-400 mt-1 block">Value: 10 points = ₹1</span>
        </p>

        <div className="bg-gray-50 rounded-xl p-3 flex justify-between items-center border border-gray-100 mb-4">
          <span className="text-sm font-bold text-gray-600">You Get:</span>
          <span className="text-2xl font-black text-[#012b72]">₹550</span>
        </div>

        <button 
          onClick={handleConvert}
          className="w-full bg-[#00baf2] text-white rounded-xl py-3 font-bold shadow-lg shadow-blue-400/20 active:bg-blue-500 transition-colors"
        >
          Convert All 5,500 Points
        </button>
      </div>

    </div>
  );
}