import { useParams } from "react-router-dom";

const StudentReport = () => {
  const { id } = useParams();

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold">Student Report</h1>

      <p className="mt-1 text-base-content/60">
        Detailed performance report for student {id}.
      </p>

      <div className="card mt-6 border border-base-300 bg-base-100 shadow-sm">
        <div className="card-body">
          <h2 className="card-title">Performance Summary</h2>

          <div className="overflow-x-auto">
            <table className="table">
              <thead>
                <tr>
                  <th>Topic</th>
                  <th>Score</th>
                  <th>Performance</th>
                </tr>
              </thead>

              <tbody>
                <tr>
                  <td>Algebra</td>
                  <td>75%</td>
                  <td>
                    <span className="badge badge-success">Good</span>
                  </td>
                </tr>

                <tr>
                  <td>Geometry</td>
                  <td>62%</td>
                  <td>
                    <span className="badge badge-warning">Medium</span>
                  </td>
                </tr>

                <tr>
                  <td>Fractions</td>
                  <td>42%</td>
                  <td>
                    <span className="badge badge-error">Weak</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentReport;