import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
<div>
    <h1>Time Table</h1>
    <table border="=1" cellspacing="10" cellpadding="10">
      <tr>
        <th>Oday</th>
        <th>1</th>
        <th>2</th>
        <th>3</th>
        <th>4</th>
        <th>5</th>
        <th>6</th>
      </tr>
      <tr>
        <td>Monday</td>
        <td>25EC2101E
          L-S-2-Room No-L303</td>
        <td>25EC2101E
          L-S-2-Room No-L303</td>
        <td>25SC1204E
          S-S-2-Room No-L303</td>
        <td>25SC1204E
          S-S-2-Room No-L303</td>
        <td>25CS1201E
          S-S-2-Room No-L303</td>
        <td>25CS1201E
          S-S-2-Room No-L303</td>
      </tr>
      <tr>
        <td>Tuesday</td>
        <td>25MT1205E
          L-S-2-Room No-L303</td>
        <td>25MT1205E
          L-S-2-Room No-L303</td>
        <td>25SC1204E
          S-S-2-Room No-L303</td>
        <td>25SC1204E
          S-S-2-Room No-L303</td>
        <td>25CS1201E
          S-S-2-Room No-L303</td>
        <td>25CS1201E
          S-S-2-Room No-L303</td>
      </tr>
      <tr>
        <td>Wednesday</td>
        <td>25CS1204E
          L-S-2-Room No-L303</td>
        <td>25CS1204E
          L-S-2-Room No-L303</td>
        <td>25EC2101E
          S-S-2-Room No-L303</td>
        <td>25EC2101E
          S-S-2-Room No-L303</td>
        <td>25UC1204E
          P-S-2-Room No-L303</td>
        <td>25UC1204E
          P-S-2-Room No-L303</td>
      </tr>
      <tr>
        <td>Thursday</td>
        <td>25SC1204E
          P-S-2-Room No-L303</td>
        <td>25SC1204E
          P-S-2-Room No-L303</td>
        <td>25EC2101E
          S-S-2-Room No-L303</td>
        <td>25EC2101E
          S-S-2-Room No-L303</td>
        <td>25UC1204E
          P-S-2-Room No-L303</td>
        <td>25UC1204E
          P-S-2-Room No-L303</td>
      </tr>
      <tr>
        <td>Friday</td>
        <td>25MT1205E
          P-S-2-Room No-L303</td>
        <td>25MT1205E
          P-S-2-Room No-L303</td>
        <td>25CS1201E
          P-S-2-Room No-L303</td>
        <td>25CS1201E
          P-S-2-Room No-L303</td>
        <td>25SC1204E
          S-S-2-Room No-L303</td>
        <td>25SC1204E
          S-S-2-Room No-L303</td>
      </tr>
      <tr>
        <td>Saturday</td>
        <td>25MT1205E
          P-S-2-Room No-L303</td>
        <td>25MT1205E
          P-S-2-Room No-L303</td>
        <td>25CS1201E
          P-S-2-Room No-L303</td>
        <td>25CS1201E
          S-S-2-Room No-L303</td>
        <td>25SC1204E
          S-S-2-Room No-L303</td>
        <td>25SC1204E
          S-S-2-Room No-L303</td>
      </tr>
    </table>
   </div>
  )
}

export default App
