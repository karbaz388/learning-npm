// fetch('https://jsonplaceholder.typicode.com/todos/1')
//       .then(response => response.json())
//       .then(json => console.log(json))

import axios from 'axios'
// can be used inplace fetch
axios.get('https://jsonplaceholder.typicode.com/todos/1').then((response)=>{console.log(response.data);})

