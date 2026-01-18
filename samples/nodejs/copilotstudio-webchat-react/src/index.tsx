/**
 * Copyright (c) Microsoft Corporation. All rights reserved.
 * Licensed under the MIT License.
 */

import React from 'react'
import ReactDOM from 'react-dom'
import App from './App'
import './styles.css'

ReactDOM.render(
  <div style={{
    width: '100%',
    minHeight: '100vh',
    margin: 0,
  }}
  >
    <App />
  </div>, document.getElementById('root')
)
