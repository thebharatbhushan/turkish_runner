import Background from "./GameUI/Background.js";
import Player from "./GameUI/Player.js";
import Collectable from "./GameUI/Collectable.js";
import HUD from "./GameUI/HUD.js";

export default class GameScene extends Phaser.Scene {
  constructor() {
    super("GameScene");

    this.scrollSpeed = 6;
  }

  create() {
    this.bg = new Background(this);
    this.bg.CreateBackground();

    this.player = new Player(this);
    this.player.CreatePlayer();

    this.collect = new Collectable(this);
    this.collect.CreateCollect();

    this.hud = new HUD(this);
    this.hud.createUI();

    this.gameReady = true;

    this.physics.add.overlap(
      this.player.player,
      this.collect.items,
      (player, item) => {
        this.handleCollection(item);
      }
    );
  }

  update() {
    if (!this.gameReady) return;

    this.bg.scroll(this.scrollSpeed);
    this.collect.update(this.scrollSpeed);
    this.player.update();
  }

  // -------------------------
  // ITEM COLLECTION LOGIC
  // -------------------------
  handleCollection(item) {
    if (!item.active) return;

    if (item.isRequired) {
      const completed = this.hud.collect(item.letter);

      if (completed) this.levelComplete();
    }

    item.destroy();
  }

  // -------------------------
  // LEVEL COMPLETE
  // -------------------------
  levelComplete() {
    this.gameReady = false;

   const lvlComplete = this.add.text(1920/2, 1080/2, "LEVEL COMPLETE!", {
    fontSize: "80px",
    color: "#460216ff",
    fontFamily: "Roboto-Black",
    fontStyle: "bold",
    stroke: "#FFFFFF",
    strokeThickness: 10
}).setOrigin(0.5);

lvlComplete.setScale(0);
lvlComplete.setAlpha(0);

this.tweens.add({
    targets: lvlComplete,
    scale: 1,
    alpha: 1,
    ease: "Back.Out",
    duration: 800
});


  }
}
