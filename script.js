// 游戏状态管理
class GameState {
    constructor() {
        this.reset();
        this.difficulty = 'medium';
    }

    reset() {
        this.score = 0;
        this.correctCount = 0;
        this.totalCount = 0;
        this.currentQuestion = null;
        this.timeRemaining = 60;
        this.gameActive = false;
        this.gameStarted = false;
        this.answered = false;
    }

    setDifficulty(difficulty) {
        this.difficulty = difficulty;
        const config = GAME_CONFIG[difficulty];
        this.timeRemaining = config.timeLimit;
    }

    addPoint(points) {
        this.score += points;
    }

    getConfig() {
        return GAME_CONFIG[this.difficulty];
    }
}

// 全局游戏状态
const game = new GameState();

// DOM 元素
const startScreen = document.getElementById('startScreen');
const gameScreen = document.getElementById('gameScreen');
const endScreen = document.getElementById('endScreen');

const startBtn = document.getElementById('startBtn');
const restartBtn = document.getElementById('restartBtn');
const homeBtn = document.getElementById('homeBtn');

const scoreDisplay = document.getElementById('score');
const timerDisplay = document.getElementById('timer');
const progressDisplay = document.getElementById('progress');

const chineseWordDisplay = document.getElementById('chineseWord');
const optionButtons = document.querySelectorAll('.option-btn');
const feedbackElement = document.getElementById('feedback');

const difficultyButtons = document.querySelectorAll('.difficulty-btn');

// 事件监听器
startBtn.addEventListener('click', startGame);
restartBtn.addEventListener('click', restartGame);
homeBtn.addEventListener('click', goHome);

optionButtons.forEach(button => {
    button.addEventListener('click', handleAnswer);
});

difficultyButtons.forEach(button => {
    button.addEventListener('click', () => {
        difficultyButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
        game.setDifficulty(button.dataset.difficulty);
    });
});

// 初始化游戏
function initGame() {
    game.reset();
    game.setDifficulty('medium');
    showScreen('start');
    updateUI();
}

// 开始游戏
function startGame() {
    game.reset();
    game.gameActive = true;
    game.gameStarted = true;
    
    showScreen('game');
    nextQuestion();
    startTimer();
    updateUI();
}

// 重新开始游戏（保持相同难度）
function restartGame() {
    game.reset();
    game.gameActive = true;
    game.gameStarted = true;
    
    showScreen('game');
    nextQuestion();
    startTimer();
    updateUI();
}

// 返回主菜单
function goHome() {
    game.reset();
    game.gameActive = false;
    showScreen('start');
    updateUI();
}

// 显示对应的屏幕
function showScreen(screenName) {
    startScreen.classList.remove('active');
    gameScreen.classList.remove('active');
    endScreen.classList.remove('active');
    
    switch(screenName) {
        case 'start':
            startScreen.classList.add('active');
            break;
        case 'game':
            gameScreen.classList.add('active');
            break;
        case 'end':
            endScreen.classList.add('active');
            break;
    }
}

// 获取下一题
function nextQuestion() {
    const config = game.getConfig();
    if (game.totalCount >= config.questionsCount) {
        endGame();
        return;
    }

    game.currentQuestion = getRandomQuestion();
    game.answered = false;
    
    displayQuestion();
    resetButtons();
    updateUI();
}

// 显示问题
function displayQuestion() {
    chineseWordDisplay.textContent = game.currentQuestion.chinese;
    
    optionButtons.forEach((button, index) => {
        const optionText = button.querySelector('.option-text');
        optionText.textContent = game.currentQuestion.options[index];
    });
}

// 重置按钮样式
function resetButtons() {
    optionButtons.forEach(button => {
        button.classList.remove('selected', 'correct', 'incorrect');
        button.disabled = false;
    });
    feedbackElement.textContent = '';
    feedbackElement.className = 'feedback';
}

// 处理答案
function handleAnswer(event) {
    if (game.answered || !game.gameActive) return;
    
    const selectedIndex = parseInt(event.currentTarget.dataset.index);
    const isCorrect = selectedIndex === game.currentQuestion.correctIndex;
    
    game.answered = true;
    
    // 禁用所有按钮
    optionButtons.forEach(button => button.disabled = true);
    
    // 显示正确答案
    const correctButton = optionButtons[game.currentQuestion.correctIndex];
    correctButton.classList.add('correct');
    
    if (isCorrect) {
        // 答对
        game.correctCount++;
        const points = game.getConfig().pointsPerCorrect;
        game.addPoint(points);
        
        // 显示反馈
        showFeedback('✓ 正确!', 'correct');
        playCorrectAnimation();
    } else {
        // 答错
        event.currentTarget.classList.add('incorrect');
        showFeedback('✗ 错误! 正确答案已标记', 'incorrect');
        playIncorrectAnimation();
    }
    
    updateUI();
    game.totalCount++;
    
    // 延迟显示下一题
    const config = game.getConfig();
    if (game.totalCount < config.questionsCount) {
        setTimeout(() => {
            nextQuestion();
        }, 1500);
    } else {
        setTimeout(() => {
            endGame();
        }, 1500);
    }
}

// 显示反馈
function showFeedback(message, type) {
    feedbackElement.textContent = message;
    feedbackElement.className = `feedback ${type}`;
}

// 播放正确动画
function playCorrectAnimation() {
    // 振动效果（如果支持）
    if (navigator.vibrate) {
        navigator.vibrate(50);
    }
    
    // 丢纸屑效果
    createConfetti();
}

// 播放错误动画
function playIncorrectAnimation() {
    // 振动效果
    if (navigator.vibrate) {
        navigator.vibrate([50, 50, 50]);
    }
}

// 创建庆祝纸屑效果
function createConfetti() {
    const confettiPieces = 20;
    
    for (let i = 0; i < confettiPieces; i++) {
        const confetti = document.createElement('div');
        confetti.style.cssText = `
            position: fixed;
            width: 10px;
            height: 10px;
            background: ${['#FF6B6B', '#FFD93D', '#4ECDC4', '#FF8EAA'][Math.floor(Math.random() * 4)]};
            pointer-events: none;
            border-radius: 50%;
            left: ${Math.random() * 100}%;
            top: -10px;
            z-index: 1000;
        `;
        
        document.body.appendChild(confetti);
        
        // 动画
        const duration = 1000 + Math.random() * 500;
        const left = Math.random() * 200 - 100;
        
        confetti.animate([
            { transform: 'translateY(0) translateX(0)', opacity: 1 },
            { transform: `translateY(${window.innerHeight + 20}px) translateX(${left}px)`, opacity: 0 }
        ], {
            duration: duration,
            easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
        });
        
        setTimeout(() => confetti.remove(), duration);
    }
}

// 计时器
let timerInterval;

function startTimer() {
    const config = game.getConfig();
    game.timeRemaining = config.timeLimit;
    
    timerInterval = setInterval(() => {
        game.timeRemaining--;
        updateUI();
        
        if (game.timeRemaining <= 0) {
            clearInterval(timerInterval);
            game.gameActive = false;
            endGame();
        }
    }, 1000);
}

// 更新UI
function updateUI() {
    scoreDisplay.textContent = game.score;
    timerDisplay.textContent = Math.max(0, game.timeRemaining);
    
    const config = game.getConfig();
    progressDisplay.textContent = `${game.totalCount}/${config.questionsCount}`;
}

// 游戏结束
function endGame() {
    clearInterval(timerInterval);
    game.gameActive = false;
    
    const config = game.getConfig();
    const accuracy = config.questionsCount > 0 ? Math.round((game.correctCount / config.questionsCount) * 100) : 0;
    
    // 生成评价信息
    let message = '';
    let emoji = '';
    
    if (accuracy >= 90) {
        message = '🎉 太棒了!你就是英语高手!';
        emoji = '😍';
    } else if (accuracy >= 70) {
        message = '👍 不错!继续加油练习!';
        emoji = '🤗';
    } else if (accuracy >= 50) {
        message = '💪 加油!多练习就会进步!';
        emoji = '😊';
    } else {
        message = '📚 不放弃,再来一次!';
        emoji = '🤔';
    }
    
    // 更新结束画面
    document.getElementById('finalScore').textContent = game.score;
    document.getElementById('correctCount').textContent = `${game.correctCount}/${config.questionsCount}`;
    document.getElementById('accuracy').textContent = `${accuracy}%`;
    document.getElementById('performanceMessage').textContent = message;
    document.getElementById('endEmoji').textContent = emoji;
    
    showScreen('end');
}

// 页面加载时初始化
document.addEventListener('DOMContentLoaded', () => {
    initGame();
});

// 防止页面在游戏中被关闭（可选）
window.addEventListener('beforeunload', (e) => {
    if (game.gameActive && game.gameStarted) {
        e.preventDefault();
        e.returnValue = '游戏还未结束，确定离开吗？';
        return '游戏还未结束，确定离开吗？';
    }
});
