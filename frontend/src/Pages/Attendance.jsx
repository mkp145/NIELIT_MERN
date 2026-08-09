import "./Pages.css";

export default function Attendance() {
  return (
    <div className="page-container">

      <div className="page-title">
        <h1>Attendance</h1>
        <p>Attendance Record - Semester V</p>
      </div>

      <div className="table-card">

        <table className="erp-table">

          <thead>
            <tr>
              <th>Subject</th>
              <th>Classes Held</th>
              <th>Classes Attended</th>
              <th>Attendance %</th>
            </tr>
          </thead>

          <tbody>

            <tr>
              <td>Machine Learning</td>
              <td>42</td>
              <td>39</td>
              <td className="good">92.8%</td>
            </tr>

            <tr>
              <td>Deep Learning</td>
              <td>38</td>
              <td>35</td>
              <td className="good">92.1%</td>
            </tr>

            <tr>
              <td>DBMS</td>
              <td>40</td>
              <td>37</td>
              <td className="good">92.5%</td>
            </tr>

            <tr>
              <td>Operating System</td>
              <td>41</td>
              <td>34</td>
              <td className="warning">82.9%</td>
            </tr>

            <tr>
              <td>Computer Networks</td>
              <td>39</td>
              <td>38</td>
              <td className="good">97.4%</td>
            </tr>

          </tbody>

        </table>

      </div>

    </div>
  );
}