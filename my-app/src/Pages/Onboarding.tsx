import { useState } from "react";
import ProgressBar from "../components/ProgressBar";
import OptionCard from "../components/Optiocard";
const goals = ["Lose Weight", "Gain Muscle", "Eat Healthy", "Manage Diabetes"];
const diets = ["Vegetarian", "Non-Vegetarian", "Vegan", "Keto"];

export default function Onboarding() {
  const [step, setStep] = useState(1);
  const [goal, setGoal] = useState("");
  const [diet, setDiet] = useState("");

  const totalSteps = 4;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-white px-4">
      <div className="w-full max-w-md bg-white p-6 rounded-3xl shadow-xl transition-all">
        <ProgressBar step={step} total={totalSteps} />

        {/* STEP 1 */}
        {step === 1 && (
          <div className="animate-fadeIn">
            <h1 className="text-3xl font-bold mb-3">
              Welcome to <span className="text-green-500">AnyFeast</span> 👋
            </h1>
            <p className="text-gray-600 mb-8">
              Personalized AI meal plans designed just for you — in under a minute.
            </p>
            <button
              onClick={() => setStep(2)}
              className="w-full bg-gradient-to-r from-green-500 to-green-600 text-white py-3 rounded-2xl font-semibold shadow hover:opacity-90 transition"
            >
              Get Started →
            </button>
          </div>
        )}

        {/* STEP 2 */}
        {step === 2 && (
          <div className="animate-fadeIn">
            <h2 className="text-xl font-semibold mb-2">
              What’s your primary goal?
            </h2>
            <p className="text-gray-500 text-sm mb-6">
              This helps us personalize your meal plan.
            </p>

            <div className="grid grid-cols-2 gap-4 mb-8">
              {goals.map((g) => (
                <OptionCard
                  key={g}
                  label={g}
                  selected={goal === g}
                  onClick={() => setGoal(g)}
                />
              ))}
            </div>

            <button
              disabled={!goal}
              onClick={() => setStep(3)}
              className="w-full bg-green-500 disabled:opacity-40 text-white py-3 rounded-2xl font-semibold transition"
            >
              Continue →
            </button>
          </div>
        )}

        {/* STEP 3 */}
        {step === 3 && (
          <div className="animate-fadeIn">
            <h2 className="text-xl font-semibold mb-2">
              Dietary Preference
            </h2>
            <p className="text-gray-500 text-sm mb-6">
              Optional — you can skip this step.
            </p>

            <div className="grid grid-cols-2 gap-4 mb-8">
              {diets.map((d) => (
                <OptionCard
                  key={d}
                  label={d}
                  selected={diet === d}
                  onClick={() => setDiet(d)}
                />
              ))}
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setStep(4)}
                className="flex-1 border border-gray-300 py-3 rounded-2xl"
              >
                Skip
              </button>
              <button
                onClick={() => setStep(4)}
                className="flex-1 bg-green-500 text-white py-3 rounded-2xl font-semibold"
              >
                Continue →
              </button>
            </div>
          </div>
        )}

        {/* STEP 4 */}
        {step === 4 && (
          <div className="animate-fadeIn text-center">
            <h2 className="text-2xl font-bold mb-3">
              You’re all set 🎉
            </h2>
            <p className="text-gray-600 mb-6">
              We’ll create a meal plan tailored to:
              <br />
              <b>{goal || "your goals"}</b> &{" "}
              <b>{diet || "your preferences"}</b>
            </p>
            <button className="w-full bg-gradient-to-r from-green-500 to-green-600 text-white py-3 rounded-2xl font-semibold shadow">
              Generate My Meal Plan 🚀
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
