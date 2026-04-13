import { StrictMode } from 'react' //строгий режим разработки для поиска проблем
import { createRoot } from 'react-dom/client' // апишка для рендеринга
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
) 
