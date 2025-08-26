import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import Parent from './Props/Parent';
import Counter  from './Counter/Counter';
import Task1 from './Sesion6/Task1';
import CompA from './Session 7/CompA';
import List from './Session8/List';
import External from './Typesofcss/External';
import Material from './Materialui/Material';
import Practise2 from './Materialui/Practise2';
import Practice3 from './Materialui/Practice3';
import DummyApi from './ApiHandling/DummyApi';
import Form from './Form/Form';
import ModelFrm from './Form/ReactModel/ModelFrm';
import Condirend from './Form/ReactModel/Condirend';
import WelcomeCard from './Functional Component/Functional component';
import { Http } from '@mui/icons-material';
import HTTPRequests from './Login/HTTPRequests/HTTPRequests';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
  <HTTPRequests></HTTPRequests>
  </React.StrictMode>

);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
