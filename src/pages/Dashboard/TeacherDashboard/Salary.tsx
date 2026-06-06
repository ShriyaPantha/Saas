const Salary = () => {
  return (
    <div className="p-4 md:p-6 space-y-6">

      <div>
        <h1 className="text-2xl font-bold">Salary Dashboard</h1>
        <p className="text-sm text-slate-500">Monthly payment tracking</p>
      </div>

      {/* MAIN CARD */}
      <div className="bg-white p-6 rounded-xl shadow">

        <div className="flex flex-col md:flex-row md:justify-between gap-4">

          <div>
            <p className="text-slate-500 text-sm">Current Salary</p>
            <h2 className="text-3xl font-bold text-green-600">
              NPR 55,000
            </h2>
          </div>

          <div className="text-right">
            <p className="text-slate-500 text-sm">Status</p>
            <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-semibold">
              Paid
            </span>
          </div>

        </div>

        <div className="mt-6 text-sm text-slate-500">
          Last payment received on 2026-06-01. All dues cleared.
        </div>

      </div>

      {/* HISTORY */}
      <div className="bg-white rounded-xl shadow">

        <div className="p-4 border-b font-semibold">
          Payment History
        </div>

        {["May 2026", "April 2026", "March 2026"].map((m, i) => (
          <div
            key={i}
            className="flex justify-between p-4 hover:bg-slate-50"
          >
            <span>{m}</span>
            <span className="text-green-600 font-semibold">Paid</span>
          </div>
        ))}

      </div>

    </div>
  );
};

export default Salary;