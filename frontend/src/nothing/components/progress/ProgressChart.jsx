const ProgressChart = ({ data = [] }) => {
  return (
    <div className="card border border-base-300 bg-base-100 shadow-sm">
      <div className="card-body">

        <h2 className="card-title">
          Progress Overview
        </h2>

        <div className="mt-5 space-y-4">
          {data.map((item) => (
            <div key={item.label}>

              <div className="mb-1 flex justify-between text-sm">
                <span>{item.label}</span>

                <span className="font-semibold">
                  {item.value}%
                </span>
              </div>

              <progress
                className="progress progress-primary w-full"
                value={item.value}
                max="100"
              ></progress>

            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default ProgressChart;