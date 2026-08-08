import { useRef, useEffect, useState } from "react";

const GAME_WIDTH = 600;
const GAME_HEIGHT = 220;
const GROUND_Y = 175;
const GRAVITY = 0.65;
const JUMP_FORCE = -12;
const PLAYER_SIZE = 28;

function createObstacle(startX, difficultyLevel) {
  const shapes = ["block", "spike", "tall"];
  const shapeIndex = Math.floor(Math.random() * shapes.length);
  const shape = shapes[shapeIndex];

  let width = 18;
  let height = 28;

  if (shape === "block") {
    width = 20;
    height = 24;
  } else if (shape === "spike") {
    width = 16;
    height = 34;
  } else if (shape === "tall") {
    width = 14;
    height = 46;
  }

  return { x: startX, width, height, shape, passed: false };
}

function RunnerGame() {
  const canvasRef = useRef(null);
  const animationRef = useRef(null);
  const gameStateRef = useRef(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isGameOver, setIsGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState(0);

  function startGame() {
    gameStateRef.current = {
      playerY: GROUND_Y - PLAYER_SIZE,
      velocityY: 0,
      isJumping: false,
      obstacles: [],
      clouds: [
        { x: 100, y: 30, size: 30 },
        { x: 300, y: 50, size: 22 },
        { x: 480, y: 25, size: 26 },
      ],
      frame: 0,
      speed: 4.5,
      score: 0,
      nextSpawnFrame: 80,
      runCycle: 0,
    };

    setIsGameOver(false);
    setScore(0);
    setIsPlaying(true);
  }

  function jump() {
    const state = gameStateRef.current;
    if (state && !state.isJumping) {
      state.velocityY = JUMP_FORCE;
      state.isJumping = true;
    }
  }

  useEffect(() => {
    function handleKeyDown(event) {
      if (event.code === "Space" || event.code === "ArrowUp") {
        event.preventDefault();
        if (isPlaying) {
          jump();
        }
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isPlaying]);

  useEffect(() => {
    if (!isPlaying) {
      return;
    }

    const canvas = canvasRef.current;
    const context = canvas.getContext("2d");

    function drawBackground(state) {
      const skyGradient = context.createLinearGradient(0, 0, 0, GAME_HEIGHT);
      skyGradient.addColorStop(0, "#bfdbfe");
      skyGradient.addColorStop(1, "#eff6ff");
      context.fillStyle = skyGradient;
      context.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);

      context.fillStyle = "rgba(255, 255, 255, 0.85)";
      for (const cloud of state.clouds) {
        context.beginPath();
        context.arc(cloud.x, cloud.y, cloud.size * 0.5, 0, Math.PI * 2);
        context.arc(cloud.x + cloud.size * 0.5, cloud.y + 5, cloud.size * 0.4, 0, Math.PI * 2);
        context.arc(cloud.x - cloud.size * 0.5, cloud.y + 5, cloud.size * 0.4, 0, Math.PI * 2);
        context.fill();
      }

      const groundGradient = context.createLinearGradient(0, GROUND_Y, 0, GAME_HEIGHT);
      groundGradient.addColorStop(0, "#86efac");
      groundGradient.addColorStop(1, "#4ade80");
      context.fillStyle = groundGradient;
      context.fillRect(0, GROUND_Y, GAME_WIDTH, GAME_HEIGHT - GROUND_Y);

      context.strokeStyle = "#22c55e";
      context.lineWidth = 2;
      context.beginPath();
      context.moveTo(0, GROUND_Y);
      context.lineTo(GAME_WIDTH, GROUND_Y);
      context.stroke();

      context.fillStyle = "rgba(255, 255, 255, 0.4)";
      const dashOffset = state.frame % 40;
      for (let dashX = -dashOffset; dashX < GAME_WIDTH; dashX = dashX + 40) {
        context.fillRect(dashX, GROUND_Y + 8, 18, 3);
      }
    }

    function drawPlayer(state) {
      const bodyX = 40;
      const bodyY = state.playerY;
      const squish = state.isJumping ? 0 : Math.sin(state.runCycle * 0.5) * 2;

      context.save();
      context.translate(bodyX + PLAYER_SIZE / 2, bodyY + PLAYER_SIZE / 2);

      context.fillStyle = "#2563eb";
      context.beginPath();
      context.roundRect(
        -PLAYER_SIZE / 2,
        -PLAYER_SIZE / 2 + squish,
        PLAYER_SIZE,
        PLAYER_SIZE - squish,
        6
      );
      context.fill();

      context.fillStyle = "#1e3a8a";
      context.beginPath();
      context.arc(4, -4, 4, 0, Math.PI * 2);
      context.fill();

      if (!state.isJumping) {
        context.strokeStyle = "#1d4ed8";
        context.lineWidth = 3;
        const legOffset = Math.sin(state.runCycle * 0.5) * 5;
        context.beginPath();
        context.moveTo(-6, PLAYER_SIZE / 2 - squish);
        context.lineTo(-6 + legOffset, PLAYER_SIZE / 2 + 6);
        context.stroke();
        context.beginPath();
        context.moveTo(6, PLAYER_SIZE / 2 - squish);
        context.lineTo(6 - legOffset, PLAYER_SIZE / 2 + 6);
        context.stroke();
      }

      context.restore();
    }

    function drawObstacle(obstacle) {
      const baseX = obstacle.x;
      const topY = GROUND_Y - obstacle.height;

      if (obstacle.shape === "spike") {
        context.fillStyle = "#dc2626";
        context.beginPath();
        context.moveTo(baseX, GROUND_Y);
        context.lineTo(baseX + obstacle.width / 2, topY);
        context.lineTo(baseX + obstacle.width, GROUND_Y);
        context.closePath();
        context.fill();
      } else if (obstacle.shape === "tall") {
        context.fillStyle = "#7c3aed";
        context.fillRect(baseX, topY, obstacle.width, obstacle.height);
        context.fillStyle = "#6d28d9";
        context.fillRect(baseX, topY, obstacle.width, 6);
      } else {
        context.fillStyle = "#57534e";
        context.beginPath();
        context.roundRect(baseX, topY, obstacle.width, obstacle.height, 4);
        context.fill();
      }
    }

    function loop() {
      const state = gameStateRef.current;
      state.frame = state.frame + 1;
      state.runCycle = state.runCycle + 1;

      state.velocityY = state.velocityY + GRAVITY;
      state.playerY = state.playerY + state.velocityY;

      if (state.playerY >= GROUND_Y - PLAYER_SIZE) {
        state.playerY = GROUND_Y - PLAYER_SIZE;
        state.velocityY = 0;
        state.isJumping = false;
      }

      for (const cloud of state.clouds) {
        cloud.x = cloud.x - 0.3;
        if (cloud.x < -40) {
          cloud.x = GAME_WIDTH + 40;
        }
      }

      if (state.frame >= state.nextSpawnFrame) {
        const difficultyLevel = Math.floor(state.score / 8);
        const clusterChance = Math.min(0.15 + difficultyLevel * 0.05, 0.4);
        const isCluster = Math.random() < clusterChance;

        state.obstacles.push(createObstacle(GAME_WIDTH, difficultyLevel));

        if (isCluster) {
          state.obstacles.push(createObstacle(GAME_WIDTH + 40, difficultyLevel));
        }

        const minGap = Math.max(55, 90 - difficultyLevel * 4);
        const maxGap = Math.max(minGap + 20, 140 - difficultyLevel * 5);
        state.nextSpawnFrame = state.frame + minGap + Math.random() * (maxGap - minGap);
      }

      const newObstacles = [];
      for (const obstacle of state.obstacles) {
        obstacle.x = obstacle.x - state.speed;

        if (obstacle.x + obstacle.width > 0) {
          newObstacles.push(obstacle);
        }

        if (!obstacle.passed && obstacle.x + obstacle.width < 40) {
          obstacle.passed = true;
          state.score = state.score + 1;
        }
      }
      state.obstacles = newObstacles;

      if (state.frame % 400 === 0) {
        state.speed = state.speed + 0.4;
      }

      let collided = false;
      for (const obstacle of state.obstacles) {
        const playerLeft = 40;
        const playerRight = 40 + PLAYER_SIZE - 4;
        const playerTop = state.playerY + 4;
        const playerBottom = state.playerY + PLAYER_SIZE;

        const obstacleLeft = obstacle.x;
        const obstacleRight = obstacle.x + obstacle.width;
        const obstacleTop = GROUND_Y - obstacle.height;
        const obstacleBottom = GROUND_Y;

        const overlapsX = playerRight > obstacleLeft && playerLeft < obstacleRight;
        const overlapsY = playerBottom > obstacleTop && playerTop < obstacleBottom;

        if (overlapsX && overlapsY) {
          collided = true;
        }
      }

      drawBackground(state);
      for (const obstacle of state.obstacles) {
        drawObstacle(obstacle);
      }
      drawPlayer(state);

      setScore(state.score);

      if (collided) {
        setIsPlaying(false);
        setIsGameOver(true);
        setBestScore((previous) => {
          if (state.score > previous) {
            return state.score;
          }
          return previous;
        });
        return;
      }

      animationRef.current = requestAnimationFrame(loop);
    }

    animationRef.current = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(animationRef.current);
    };
  }, [isPlaying]);

  function handleCanvasClick() {
    if (isPlaying) {
      jump();
    }
  }

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="relative border border-slate-300 dark:border-slate-700 rounded-lg overflow-hidden">
        <canvas
          ref={canvasRef}
          width={GAME_WIDTH}
          height={GAME_HEIGHT}
          onClick={handleCanvasClick}
          className="block cursor-pointer"
        />

        {!isPlaying && !isGameOver ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-white/90 dark:bg-slate-950/90">
            <p className="text-slate-600 dark:text-slate-300 text-sm mb-3">
              Press Space or click to jump over obstacles
            </p>
            <button
              onClick={startGame}
              className="px-5 py-2 bg-blue-500 hover:bg-blue-600 rounded-lg text-white text-sm"
            >
              Play
            </button>
          </div>
        ) : null}

        {isGameOver ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-white/90 dark:bg-slate-950/90">
            <p className="text-slate-900 dark:text-white font-semibold mb-1">Game Over</p>
            <p className="text-slate-500 dark:text-slate-400 text-sm mb-3">
              Score: {score} — Best: {bestScore}
            </p>
            <button
              onClick={startGame}
              className="px-5 py-2 bg-blue-500 hover:bg-blue-600 rounded-lg text-white text-sm"
            >
              Play Again
            </button>
          </div>
        ) : null}
      </div>

      {isPlaying ? (
        <p className="text-slate-500 dark:text-slate-400 text-sm">Score: {score}</p>
      ) : null}
    </div>
  );
}

export default RunnerGame;