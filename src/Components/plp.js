import React, { useEffect, useState } from 'react';
import Head from './Head';
import axios from 'axios';

export default function Plp() {
  let [whislist, wfunc] = useState([]);
  let link_1 = 'https://68a344b8c5a31eb7bb1fa905.mockapi.io/whish';

  useEffect(() => {
    axios.get(link_1).then((e) => {
      wfunc(e.data);
    });
  }, []);

  return (
    <div>
      <Head />
      {whislist.map((w) => (
        <div>
          <p>{w.product_name}</p>
          <p>{w.product_price}</p>
          {/* <p>{product_image}</p> */}
        </div>
      ))}
    </div>
  );
}
