import React, { useState } from 'react';
import {
  X,
  Check,
  Zap,
  Crown,
  ShieldCheck,
  CreditCard,
  Sparkles,
  ArrowRight,
  Gift,
  HelpCircle,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { PlanType, User } from '../types';
import { SUBSCRIPTION_PLANS } from '../data/mockBioData';

interface SubscriptionModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: User | null;
  onUpdatePlan: (newPlan: PlanType) => void;
}

export const SubscriptionModal: React.FC<SubscriptionModalProps> = ({
  isOpen,
  onClose,
  currentUser,
  onUpdatePlan,
}) => {
  const [selectedPlanId, setSelectedPlanId] = useState<PlanType>(currentUser?.plan || 'pro');
  const [isCheckoutStep, setIsCheckoutStep] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'paypal' | 'invoice'>('card');
  const [cardNumber, setCardNumber] = useState('4242 •••• •••• 4242');
  const [cardExpiry, setCardExpiry] = useState('12/28');
  const [isProcessing, setIsProcessing] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  if (!isOpen) return null;

  const handleSelectPlan = (planId: PlanType) => {
    setSelectedPlanId(planId);
  };

  const handleProceedToCheckout = () => {
    if (selectedPlanId === 'free_trial' && currentUser?.plan === 'free_trial') {
      alert('You are already enjoying the 1 Month Free Trial!');
      return;
    }
    setIsCheckoutStep(true);
  };

  const handleConfirmSubscription = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      onUpdatePlan(selectedPlanId);
      setSuccessMsg(`Successfully activated ${selectedPlanId.replace('_', ' ').toUpperCase()} Plan!`);
      
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
      });

      setTimeout(() => {
        setSuccessMsg('');
        setIsCheckoutStep(false);
        onClose();
      }, 1800);
    }, 1200);
  };

  const activePlanObj = SUBSCRIPTION_PLANS.find((p) => p.id === selectedPlanId);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-md animate-fadeIn overflow-y-auto">
      <div className="relative w-full max-w-4xl rounded-3xl border border-slate-200 bg-white shadow-2xl text-slate-800 overflow-hidden my-8">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4 bg-slate-50/80">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-amber-50 p-2.5 text-amber-600 border border-amber-200">
              <Crown className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-lg font-extrabold text-slate-900">BioStream Membership Plans</h2>
              <p className="text-xs text-slate-500">Upgrade your computational genomics workstation</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="rounded-xl p-2 text-slate-400 hover:bg-slate-200/60 hover:text-slate-800 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Success Banner */}
        {successMsg && (
          <div className="bg-emerald-50 border-b border-emerald-200 p-4 text-center text-sm font-bold text-emerald-800 flex items-center justify-center gap-2">
            <Sparkles className="h-5 w-5 text-emerald-600" />
            <span>{successMsg}</span>
          </div>
        )}

        {!isCheckoutStep ? (
          /* Step 1: Plan Cards Grid */
          <div className="p-6">
            <div className="text-center mb-8">
              <span className="rounded-full bg-teal-50 px-3.5 py-1 text-xs font-bold text-teal-700 border border-teal-200 uppercase tracking-wider">
                Upgrade Membership
              </span>
              <h3 className="mt-3 text-2xl font-extrabold text-slate-900">
                Choose the Right Tier for Your Bio Lab
              </h3>
              <p className="mt-1 text-xs text-slate-500 max-w-xl mx-auto">
                All plans feature full access to NCBI & EBI databases, genome visualization, sequence analysis algorithms, and BioAI Scholar assistant.
              </p>
            </div>

            {/* Plans Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {SUBSCRIPTION_PLANS.map((plan) => {
                const isSelected = selectedPlanId === plan.id;
                const isCurrent = currentUser?.plan === plan.id;

                return (
                  <div
                    key={plan.id}
                    onClick={() => handleSelectPlan(plan.id)}
                    className={`relative flex flex-col justify-between rounded-2xl border p-6 cursor-pointer transition-all ${
                      isSelected
                        ? 'border-teal-500 bg-teal-50/40 shadow-xl ring-2 ring-teal-500/30 scale-[1.02]'
                        : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/50'
                    }`}
                  >
                    {/* Badge */}
                    {plan.badge && (
                      <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-teal-500 px-3 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-white shadow-md">
                        {plan.badge}
                      </div>
                    )}

                    <div>
                      {/* Title & Price */}
                      <div className="flex items-center justify-between">
                        <h4 className="text-base font-extrabold text-slate-900">{plan.title}</h4>
                        {isCurrent && (
                          <span className="rounded bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-700 border border-emerald-200">
                            Active
                          </span>
                        )}
                      </div>

                      <div className="mt-4 flex items-baseline gap-1">
                        <span className="text-3xl font-black text-slate-900">{plan.priceDisplay}</span>
                        <span className="text-xs text-slate-500 font-medium">{plan.billingPeriod}</span>
                      </div>

                      <p className="mt-3 text-xs text-slate-500 leading-relaxed min-h-[36px]">
                        {plan.description}
                      </p>

                      {/* Feature Checklist */}
                      <div className="mt-6 border-t border-slate-100 pt-4 space-y-2.5">
                        {plan.features.map((feat, idx) => (
                          <div key={idx} className="flex items-start gap-2 text-xs text-slate-600">
                            <Check className="h-4 w-4 shrink-0 text-teal-600 mt-0.5" />
                            <span>{feat}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleSelectPlan(plan.id);
                        handleProceedToCheckout();
                      }}
                      className={`mt-6 w-full rounded-xl py-3 text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                        isSelected
                          ? 'bg-slate-900 text-white shadow-md hover:bg-slate-800'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      <span>{isCurrent ? 'Current Plan' : `Select ${plan.title}`}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Trial Guarantee Note */}
            <div className="mt-8 rounded-2xl bg-indigo-50/60 border border-indigo-100 p-4 flex items-center gap-3 text-xs text-slate-600">
              <Gift className="h-5 w-5 text-indigo-600 shrink-0" />
              <div>
                <span className="text-indigo-900 font-bold">1 Month Free Trial Included: </span>
                No credit card required to start the $0 Free Trial. You can upgrade to $25 / 4-months or $70 / 12-months at any time to unlock priority compute clusters and expanded storage.
              </div>
            </div>
          </div>
        ) : (
          /* Step 2: Checkout Simulation */
          <div className="p-6 max-w-xl mx-auto">
            <button
              onClick={() => setIsCheckoutStep(false)}
              className="text-xs text-teal-600 hover:underline mb-4 inline-flex items-center gap-1 font-semibold"
            >
              ← Back to plan selection
            </button>

            <h3 className="text-xl font-bold text-slate-900">Confirm & Activate Plan</h3>
            <p className="text-xs text-slate-500 mt-1">
              You are subscribing to: <strong className="text-teal-700">{activePlanObj?.title}</strong> ({activePlanObj?.priceDisplay} {activePlanObj?.billingPeriod})
            </p>

            {/* Order Summary Box */}
            <div className="mt-4 rounded-2xl bg-slate-50 border border-slate-200 p-4 space-y-2 text-xs">
              <div className="flex justify-between text-slate-600">
                <span>Selected Plan:</span>
                <span className="font-bold text-slate-900">{activePlanObj?.title}</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Duration:</span>
                <span>{activePlanObj?.durationMonths} Month(s)</span>
              </div>
              <div className="flex justify-between text-slate-800 border-t border-slate-200 pt-2 font-bold text-sm">
                <span className="text-slate-900">Total Amount Due:</span>
                <span className="text-teal-700">{activePlanObj?.priceDisplay}</span>
              </div>
            </div>

            {/* Payment Method Selector */}
            {selectedPlanId !== 'free_trial' && (
              <div className="mt-6 space-y-4">
                <label className="block text-xs font-bold text-slate-700">Select Payment Method</label>
                <div className="grid grid-cols-3 gap-3">
                  <button
                    onClick={() => setPaymentMethod('card')}
                    className={`rounded-xl border p-3 text-xs font-bold flex items-center justify-center gap-1.5 ${
                      paymentMethod === 'card'
                        ? 'border-teal-500 bg-teal-50 text-teal-800'
                        : 'border-slate-200 bg-slate-50 text-slate-500 hover:bg-slate-100'
                    }`}
                  >
                    <CreditCard className="h-4 w-4" />
                    <span>Credit Card</span>
                  </button>
                  <button
                    onClick={() => setPaymentMethod('paypal')}
                    className={`rounded-xl border p-3 text-xs font-bold flex items-center justify-center gap-1.5 ${
                      paymentMethod === 'paypal'
                        ? 'border-teal-500 bg-teal-50 text-teal-800'
                        : 'border-slate-200 bg-slate-50 text-slate-500 hover:bg-slate-100'
                    }`}
                  >
                    <span>PayPal</span>
                  </button>
                  <button
                    onClick={() => setPaymentMethod('invoice')}
                    className={`rounded-xl border p-3 text-xs font-bold flex items-center justify-center gap-1.5 ${
                      paymentMethod === 'invoice'
                        ? 'border-teal-500 bg-teal-50 text-teal-800'
                        : 'border-slate-200 bg-slate-50 text-slate-500 hover:bg-slate-100'
                    }`}
                  >
                    <span>Lab Invoice</span>
                  </button>
                </div>

                {paymentMethod === 'card' && (
                  <div className="space-y-3 rounded-2xl bg-slate-50 border border-slate-200 p-4 text-xs">
                    <div>
                      <label className="text-slate-600 block mb-1 font-semibold">Card Number</label>
                      <input
                        type="text"
                        value={cardNumber}
                        onChange={(e) => setCardNumber(e.target.value)}
                        className="w-full rounded-xl bg-white border border-slate-200 px-3 py-2 text-slate-800 focus:outline-none focus:border-teal-500 font-mono"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-slate-600 block mb-1 font-semibold">Expiry (MM/YY)</label>
                        <input
                          type="text"
                          value={cardExpiry}
                          onChange={(e) => setCardExpiry(e.target.value)}
                          className="w-full rounded-xl bg-white border border-slate-200 px-3 py-2 text-slate-800 focus:outline-none focus:border-teal-500 font-mono"
                        />
                      </div>
                      <div>
                        <label className="text-slate-600 block mb-1 font-semibold">CVC</label>
                        <input
                          type="password"
                          value="•••"
                          readOnly
                          className="w-full rounded-xl bg-white border border-slate-200 px-3 py-2 text-slate-800 focus:outline-none focus:border-teal-500 font-mono"
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Confirm Submit */}
            <button
              onClick={handleConfirmSubscription}
              disabled={isProcessing}
              className="mt-6 w-full rounded-2xl bg-slate-900 py-3.5 text-xs font-bold text-white shadow-lg hover:bg-slate-800 disabled:opacity-50 flex items-center justify-center gap-2 uppercase tracking-wide"
            >
              {isProcessing ? (
                <span>Activating Plan...</span>
              ) : (
                <>
                  <ShieldCheck className="h-4 w-4 text-teal-400" />
                  <span>
                    {selectedPlanId === 'free_trial'
                      ? 'Activate $0 Free Trial Now'
                      : `Pay ${activePlanObj?.priceDisplay} & Activate Plan`}
                  </span>
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
