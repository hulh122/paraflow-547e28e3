import { useParams, useNavigate } from 'react-router-dom';
import type { MathError } from '../types';

const ErrorDetailScreen: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  // Mock data matching the ErrorListScreen
  const mockErrors: MathError[] = [
    {
      id: '1',
      title: '求解方程：2x² + 5x - 3 = 0',
      content: '求解方程：2x² + 5x - 3 = 0\n解：使用求根公式 x = (-b ± √(b²-4ac))/2a\na=2, b=5, c=-3\n判别式 Δ = 25 - 4×2×(-3) = 25 + 24 = 49 > 0\n所以 x = (-5 ± 7)/4\nx₁ = 1/2, x₂ = -3',
      knowledgePoints: '二次方程求解，易错点在于因式分解',
      date: '2023-07-15',
      errorNumber: '错题 #001'
    },
    {
      id: '2',
      title: '计算三角函数：sin²θ + cos²θ = ?',
      content: '计算三角函数：sin²θ + cos²θ = ?\n解：这是三角函数的基本恒等式\nsin²θ + cos²θ = 1\n这个公式对于任意角度θ都成立，是三角函数中最重要的恒等式之一。',
      knowledgePoints: '基础三角恒等式，需要记忆',
      date: '2023-07-17',
      errorNumber: '错题 #002'
    },
    {
      id: '3',
      title: '求导数：f(x) = x³ - 2x² + 5x - 3',
      content: '求导数：f(x) = x³ - 2x² + 5x - 3\n解：对每一项分别求导\n- d/dx(x³) = 3x²\n- d/dx(-2x²) = -4x\n- d/dx(5x) = 5\n- d/dx(-3) = 0\n所以 f\'(x) = 3x² - 4x + 5',
      knowledgePoints: '多项式求导，注意幂的变化',
      date: '2023-07-20',
      errorNumber: '错题 #003'
    },
    {
      id: '4',
      title: '计算积分：∫(2x + 3)dx',
      content: '计算积分：∫(2x + 3)dx\n解：对每一项分别求积分\n- ∫2x dx = x² + C₁\n- ∫3 dx = 3x + C₂\n所以 ∫(2x + 3)dx = x² + 3x + C\n其中C是积分常数',
      knowledgePoints: '基础积分，注意常数项',
      date: '2023-07-22',
      errorNumber: '错题 #004'
    },
    {
      id: '5',
      title: '解不等式：x² - 4x + 3 > 0',
      content: '解不等式：x² - 4x + 3 > 0\n解：先分解因式\nx² - 4x + 3 = (x - 1)(x - 3)\n所以不等式变为 (x - 1)(x - 3) > 0\n临界点：x = 1, x = 3\n通过符号分析：x < 1 或 x > 3',
      knowledgePoints: '二次不等式，需要考虑开口方向',
      date: '2023-07-25',
      errorNumber: '错题 #005'
    },
    {
      id: '6',
      title: '求极限：lim(x→0) (sin x) / x',
      content: '求极限：lim(x→0) (sin x) / x\n解：这是一个重要极限\n当x→0时，sin x ≈ x\n所以 lim(x→0) (sin x) / x = 1\n这是三角函数极限的基本公式，需要记忆。',
      knowledgePoints: '经典极限问题，需要记忆结论',
      date: '2023-07-28',
      errorNumber: '错题 #006'
    }
  ];

  const currentError = mockErrors.find(error => error.id === id);

  const handleBack = () => {
    navigate('/');
  };

  const handleLearnNow = () => {
    // In a real app, this would generate new practice problems
    alert('恰学功能：AI正在为您生成相似的练习题...');
  };

  if (!currentError) {
    return <div>错题未找到</div>;
  }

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
          <div className="flex items-center">
            <button 
              className="flex justify-center items-center w-10 h-10 mr-4 rounded-full"
              style={{backgroundColor: 'rgba(255, 255, 255, 1)'}}
              onClick={handleBack}
            >
              <i className="fas fa-arrow-left" style={{color: 'rgba(15, 23, 42, 1)'}}></i>
            </button>
            <h1 
              className="text-[20px] font-medium"
              style={{color: 'rgba(15, 23, 42, 1)'}}
            >
              错题详情
            </h1>
          </div>
        </header>

        {/* Main Content */}
        <main className="mt-4 pr-6 pl-6">
          <div 
            className="pt-5 pr-5 pb-5 pl-5 rounded-[16px]"
            style={{backgroundColor: 'rgba(255, 255, 255, 1)'}}
          >
            <h2 
              className="mb-3 text-[14px] font-medium"
              style={{color: 'rgba(15, 23, 42, 1)'}}
            >
              题目内容
            </h2>
            <div 
              className="error-text-container pt-4 pr-4 pb-4 pl-4 rounded-[12px]"
              style={{backgroundColor: 'rgba(248, 250, 252, 1)'}}
            >
              <div 
                className="text-[12px] leading-relaxed whitespace-pre-line"
                style={{color: 'rgba(15, 23, 42, 1)'}}
              >
                {currentError.content}
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* Bottom Button */}
      <div className="flex flex-col mt-6">
        <div className="flex flex-col gap-3 pr-6 pb-2 pl-6" style={{zIndex: 10}}>
          <button 
            className="learn-now-button flex justify-center items-center h-14 rounded-full font-medium"
            style={{
              background: 'linear-gradient(45deg, rgba(45, 212, 191, 1), rgba(34, 197, 94, 1))',
              color: 'rgba(255, 255, 255, 1)'
            }}
            onClick={handleLearnNow}
          >
            <span className="text-[14px]">恰学</span>
          </button>
        </div>
        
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

export default ErrorDetailScreen;