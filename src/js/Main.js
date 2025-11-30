import { Constant } from "../js/Constant.js";
import PreloadScene from "../js/PreloadScene.js";
import GameScene from "../js/GameScene.js";

let preloadScene = new PreloadScene();
let gameScene = new GameScene();

window.onload = function () {
  let config;
  config = {
    type: Phaser.AUTO,
    width: 1920,
    height: 1080,


    scale: {
      mode: Phaser.Scale.FIT,
      autoCenter: Phaser.Scale.CENTER_BOTH,
    },

    physics: {
      default: "arcade",
      arcade: {
        gravity: { y: 800 }, 
        debug: false,
      },
    },

    loader: {},
    plugins: {},
  };

  Constant.game = new Phaser.Game(config);
  Constant.game.scene.add("PreloadScene", preloadScene);
  Constant.game.scene.add("GameScene", gameScene);

  Constant.game.scene.start("PreloadScene");
};
