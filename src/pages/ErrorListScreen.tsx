import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import type { MathError } from '../types';

const ErrorListScreen: React.FC = () => {
  const navigate = useNavigate();
  
  // Mock data based on HTML content
  const [errors] = useState<MathError[]>([
    {
      id: '1',
      title: '求解方程：2x² + 5x - 3 = 0',
      content: '求解方程：2x² + 5x - 3 = 0',
      knowledgePoints: '二次方程求解，易错点在于因式分解',
      date: '2023-07-15',
      errorNumber: '错题 #001'
    },
    {
      id: '2',
      title: '计算三角函数：sin²θ + cos²θ = ?',
      content: '计算三角函数：sin²θ + cos²θ = ?',
      knowledgePoints: '基础三角恒等式，需要记忆',
      date: '2023-07-17',
      errorNumber: '错题 #002'
    },
    {
      id: '3',
      title: '求导数：f(x) = x³ - 2x² + 5x - 3',
      content: '求导数：f(x) = x³ - 2x² + 5x - 3',
      knowledgePoints: '多项式求导，注意幂的变化',
      date: '2023-07-20',
      errorNumber: '错题 #003'
    },
    {
      id: '4',
      title: '计算积分：∫(2x + 3)dx',
      content: '计算积分：∫(2x + 3)dx',
      knowledgePoints: '基础积分，注意常数项',
      date: '2023-07-22',
      errorNumber: '错题 #004'
    },
    {
      id: '5',
      title: '解不等式：x² - 4x + 3 > 0',
      content: '解不等式：x² - 4x + 3 > 0',
      knowledgePoints: '二次不等式，需要考虑开口方向',
      date: '2023-07-25',
      errorNumber: '错题 #005'
    },
    {
      id: '6',
      title: '求极限：lim(x→0) (sin x) / x',
      content: '求极限：lim(x→0) (sin x) / x',
      knowledgePoints: '经典极限问题，需要记忆结论',
      date: '2023-07-28',
      errorNumber: '错题 #006'
    }
  ]);

  const handleErrorClick = (errorId: string) => {
    navigate(`/error/${errorId}`);
  };

  const handleAddNewError = () => {
    navigate('/add-error');
  };

  const handleNavigation = (path: string) => {
    navigate(path);
  };

  return (
    <div 
      className="font-[-apple-system,BlinkMacSystemFont,'Segoe UI'] flex flex-col justify-between w-[390px] min-h-[844px]" 
      style={{backgroundColor: 'rgba(240, 249, 255, 1)', lineHeight: '1.4'}}
    >
      {/* Status Bar */}
      <div>
        <div 
          className="text-sm flex justify-between items-center h-11 pr-6 pl-6 font-normal"
          style={{backgroundColor: 'rgba(240, 249, 255, 1)', color: 'rgba(15, 23, 42, 1)'}}
        >
          <div className="time">9:41</div>
          <div className="text-xs flex gap-x-1.5">
            <i className="fas fa-signal-perfect"></i>
            <i className="fas fa-wifi-strong"></i>
            <i className="fas fa-battery-three-quarters"></i>
          </div>
        </div>

        {/* Header */}
        <header 
          className="flex justify-between items-center h-14 pr-6 pl-6"
          style={{backgroundColor: 'rgba(240, 249, 255, 1)'}}
        >
          <h1 
            className="text-[20px] font-medium"
            style={{color: 'rgba(15, 23, 42, 1)'}}
          >
            我的错题
          </h1>
          <button 
            className="flex justify-center items-center w-10 h-10 rounded-full"
            style={{backgroundColor: 'rgba(45, 212, 191, 1)'}}
            onClick={handleAddNewError}
          >
            <div className="flex justify-center items-center w-5 h-5">
              <i className="fas fa-plus" style={{color: 'rgba(255, 255, 255, 1)'}}></i>
            </div>
          </button>
        </header>

        {/* Main Content */}
        <main className="overflow-y-auto mt-4 pr-6 pl-6">
          <div className="flex flex-col gap-3">
            {errors.map((error) => (
              <div 
                key={error.id}
                className="error-item pt-4 pr-4 pb-4 pl-4 rounded-[16px] cursor-pointer hover:opacity-80 transition-opacity"
                style={{
                  backgroundColor: 'rgba(255, 255, 255, 1)', 
                  boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.1)'
                }}
                onClick={() => handleErrorClick(error.id)}
              >
                <div className="flex justify-between items-start">
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center gap-2">
                      <div 
                        className="pt-1 pr-3 pb-1 pl-3 rounded-full text-[10px] font-medium"
                        style={{backgroundColor: 'rgba(45, 212, 191, 1)', color: 'rgba(255, 255, 255, 1)'}}
                      >
                        {error.errorNumber}
                      </div>
                      <div 
                        className="text-[12px]"
                        style={{color: 'rgba(100, 116, 139, 1)'}}
                      >
                        {error.date}
                      </div>
                    </div>
                    <h3 
                      className="text-[14px] font-medium"
                      style={{color: 'rgba(15, 23, 42, 1)'}}
                    >
                      {error.title}
                    </h3>
                    <p 
                      className="text-[12px]"
                      style={{color: 'rgba(100, 116, 139, 1)'}}
                    >
                      {error.knowledgePoints}
                    </p>
                  </div>
                  <div 
                    className="flex justify-center items-center w-5 h-5"
                    style={{color: 'rgba(100, 116, 139, 1)'}}
                  >
                    <i className="fas fa-chevron-right"></i>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>

      {/* Bottom Navigation */}
      <div className="flex flex-col mt-6">
        <nav 
          className="flex justify-around items-center mr-6 mb-3 ml-6 pt-4 pr-1 pb-4 pl-1 rounded-full"
          style={{backgroundColor: 'rgba(255, 255, 255, 1)'}}
        >
          <div 
            className="flex flex-col grow shrink items-center cursor-pointer"
            onClick={() => handleNavigation('/')}
          >
            <div 
              className="flex justify-center items-center w-5 h-5"
              style={{color: 'rgba(15, 23, 42, 1)'}}
            >
              <i className="fas fa-house"></i>
            </div>
            <span 
              className="mt-1 text-[10px]"
              style={{color: 'rgba(15, 23, 42, 1)'}}
            >
              首页
            </span>
          </div>
          
          <div className="flex flex-col grow shrink items-center">
            <div 
              className="flex justify-center items-center w-5 h-5"
              style={{color: 'rgba(15, 23, 42, 1)'}}
            >
              <i className="fas fa-exclamation-circle"></i>
            </div>
            <span 
              className="mt-1 text-[10px]"
              style={{color: 'rgba(15, 23, 42, 1)'}}
            >
              错题
            </span>
          </div>
          
          <div 
            className="flex flex-col grow shrink items-center cursor-pointer"
            onClick={() => handleNavigation('/learning')}
          >
            <div 
              className="flex justify-center items-center w-5 h-5"
              style={{color: 'rgba(148, 163, 184, 1)'}}
            >
              <i className="fas fa-book"></i>
            </div>
            <span 
              className="mt-1 text-[10px]"
              style={{color: 'rgba(148, 163, 184, 1)'}}
            >
              学习
            </span>
          </div>
          
          <div 
            className="flex flex-col grow shrink items-center cursor-pointer"
            onClick={() => handleNavigation('/profile')}
          >
            <div 
              className="flex justify-center items-center w-5 h-5"
              style={{color: 'rgba(148, 163, 184, 1)'}}
            >
              <i className="fas fa-user"></i>
            </div>
            <span 
              className="mt-1 text-[10px]"
              style={{color: 'rgba(148, 163, 184, 1)'}}
            >
              我的
            </span>
          </div>
        </nav>
        
        {/* Home Indicator */}
        <div className="flex justify-center items-center h-[34px]">
          <div 
            className="w-[134px] h-[5px] rounded-full"
            style={{backgroundColor: 'rgba(100, 116, 139, 1)'}}
          ></div>
        </div>
      </div>
    </div>
  );
};

export default ErrorListScreen;