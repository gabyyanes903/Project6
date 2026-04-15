import React from 'react'
import ReactDOM from 'react-dom/client'

import { BrowserRouter, Routes, Route } from "react-router-dom"
import App from './App'
import Layout from './routes/Layout'
import DetailView from './routes/DetailView'
import NotFound from './routes/NotFound'
import About from './routes/About'

import './App.css'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        {/* Layout wraps all pages */}
        <Route path="/" element={<Layout />}>
        
          {/* Home page */}
          <Route index element={<App />} />

          {/* Detail page for a single book */}
          <Route path="book/works/:id" element={<DetailView />} />

          <Route path="notfound" element={<NotFound />} />
          <Route path="*" element={<NotFound />} />
          <Route path="about" element={<About />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
)