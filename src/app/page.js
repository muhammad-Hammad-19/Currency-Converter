"use client";
import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";

const Home = () => {
  const [currencyData, setCurrencyData] = useState([]);
  const [result, setResult] = useState(null);

  const { register, handleSubmit, setValue } = useForm({
    defaultValues: {
      amount: 0,
      fromCurrency: "",
      toCurrency: "",
    },
  });
  
  const fetchApi = async () => {
    let res = await fetch(
      "https://v6.exchangerate-api.com/v6/8f816a15ab52b488135e1a5d/latest/USD",
    );

    const apiData = await res.json();

    let result = Object.entries(apiData.conversion_rates).map(
      ([currency, value]) => ({
        currency,
        value,
      }),
    );

    setCurrencyData(result);
  };

  useEffect(() => {
    fetchApi();
  }, []);
  useEffect(() => {
    const set1 = currencyData.find((f) => f.currency == "USD");
    setValue("fromCurrency", set1?.value);

    const set2 = currencyData.find((f) => f.currency == "PKR");

    setValue("toCurrency", set2?.value);
  }, [currencyData]);

  if (currencyData.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black text-white text-lg">
        Loading...
      </div>
    );
  }

  const onSubmit = (formData) => {
    console.log(formData, "formdata");
    const converted =
      (formData.amount / formData.fromCurrency) * formData.toCurrency;

    setResult(converted.toFixed(2));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-gray-800 flex items-center justify-center px-4">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="w-full max-w-md bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-6 text-white space-y-5"
      >
        {/* Header */}
        <div>
          <h1 className="text-2xl font-semibold">Currency Converter</h1>
          <p className="text-sm text-gray-400">
            Check live exchange rates instantly
          </p>
        </div>

        {/* Amount */}
        <div className="bg-white/5 rounded-2xl p-4 border border-white/10">
          <label className="text-xs text-gray-400">Amount</label>
          <input
            type="number"
            placeholder="0.00"
            className="w-full bg-transparent text-3xl font-bold outline-none mt-1 placeholder-gray-500"
            {...register("amount", { required: true })}
          />
        </div>

        {/* Currency Row */}
        <div className="flex items-center gap-3">
          {/* From */}
          <div className="flex-1 bg-white/5 rounded-2xl p-3 border border-white/10">
            <label className="text-xs text-gray-400">From</label>
            <select
              className="w-full bg-transparent mt-1 outline-none text-sm"
              {...register("fromCurrency")}
            >
              {currencyData.map((item, index) => (
                <option key={index} value={item.value} className="text-black">
                  {item.currency}
                </option>
              ))}
            </select>
          </div>

          {/* Swap Icon */}
          <div className="text-gray-400 text-xl mt-4">⇄</div>

          {/* To */}
          <div className="flex-1 bg-white/5 rounded-2xl p-3 border border-white/10">
            <label className="text-xs text-gray-400">To</label>
            <select
              className="w-full bg-transparent mt-1 outline-none text-sm"
              {...register("toCurrency")}
            >
              {currencyData.map((item, index) => (
                <option key={index} value={item.value} className="text-black">
                  {item.currency}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Result */}
        {result && (
          <div className="bg-green-500/10 border border-green-400/30 p-4 rounded-2xl text-center animate-fadeIn">
            <p className="text-xs text-gray-400">Converted Amount</p>
            <h2 className="text-3xl font-bold text-green-400 mt-1">{result}</h2>
          </div>
        )}

        {/* Button */}
        <button
          type="submit"
          className="w-full py-3 rounded-2xl bg-gradient-to-r from-blue-500 to-purple-500 font-semibold text-white hover:scale-[1.02] active:scale-[0.98] transition"
        >
          Convert
        </button>

        {/* Footer */}
        <p className="text-xs text-gray-500 text-center">
          Live rates • Secure • No hidden charges
        </p>
      </form>
    </div>
  );
};

export default Home;
