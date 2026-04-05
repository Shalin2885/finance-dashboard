// Placeholder for debit and credit card details.
import React from "react";
import { CreditCard, DollarSign } from "lucide-react";

const CardsSection = () => {
  const cards = [
    {
      id: 1,
      bank: "Chase",
      last4: "1234",
      balance: 5420,
      limit: 10000,
      expiry: "12/25",
    },
    {
      id: 2,
      bank: "American Express",
      last4: "5678",
      balance: 2840,
      limit: 8000,
      expiry: "08/24",
    },
  ];

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold text-gray-800 dark:text-white">
        Your Cards
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {cards.map((card) => (
          <div
            key={card.id}
            className="relative overflow-hidden bg-gradient-to-br from-primary-600 to-primary-800 rounded-2xl p-6 text-white shadow-lg hover:shadow-xl transition-all"
          >
            <div className="absolute top-4 right-4">
              <CreditCard className="w-8 h-8 opacity-50" />
            </div>

            <div className="mb-8">
              <p className="text-sm opacity-80">{card.bank}</p>
              <p className="text-2xl font-bold mt-2">
                ●●●● ●●●● ●●●● {card.last4}
              </p>
            </div>

            <div className="flex justify-between items-end">
              <div>
                <p className="text-xs opacity-80">Current Balance</p>
                <p className="text-xl font-bold">
                  ${card.balance.toLocaleString()}
                </p>
              </div>
              <div className="text-right">
                <p className="text-xs opacity-80">Available Credit</p>
                <p className="text-sm font-semibold">
                  ${(card.limit - card.balance).toLocaleString()}
                </p>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-white/20">
              <div className="flex justify-between text-xs">
                <span>Valid Thru {card.expiry}</span>
                <div className="flex items-center gap-1">
                  <DollarSign className="w-3 h-3" />
                  <span>Credit Limit: ${card.limit.toLocaleString()}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CardsSection;
