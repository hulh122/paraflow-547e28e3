import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import ErrorListScreen from './pages/ErrorListScreen';
import ErrorDetailScreen from './pages/ErrorDetailScreen';
import AddErrorScreen from './pages/AddErrorScreen';

// 获取基础路径，处理生产环境的子路径
// 在生成应用时，这个值会被替换为实际的仓库名
const basename = import.meta.env.PROD ? '/paraflow-547e28e3' : '';

function App() {
  return (
    <Router basename={basename}>
      <Layout>
        <Routes>
          <Route path="/" element={<ErrorListScreen />} />
          <Route path="/errors" element={<ErrorListScreen />} />
          <Route path="/error/:id" element={<ErrorDetailScreen />} />
          <Route path="/add-error" element={<AddErrorScreen />} />
          <Route path="/home" element={<Home />} />
          <Route path="/learning" element={<div>学习页面开发中...</div>} />
          <Route path="/profile" element={<div>个人页面开发中...</div>} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;