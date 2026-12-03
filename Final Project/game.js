// - Enforce borders
// - Make goal fixed to bottom right
// - Add unmoving obstacles
// - Add obstacles that only move once you get within sight
// - Add health
// - Add healing spawns
// - Add animation (slight variable that changes every second that moves a corner)

// Add 5+ sentences to the README about the project



class Obstacle {
	
	constructor(colorR, colorG, colorB, x, y, xSize, ySize, xSpeed, ySpeed, detection) {
		this.colorR = colorR;
		this.colorG = colorG;
		this.colorB = colorB;
		this.x = x;
		this.y = y;
		this.xSize = xSize;
		this.ySize = ySize;
		this.xSpeed = xSpeed;
		this.ySpeed = ySpeed;
		this.detection = detection;
		
		this.xOrigin = x;
		this.yOrigin = y;
	}
	
	move() {
		if (this.detection == false) {
			this.x += this.xSpeed;
			this.y += this.ySpeed;
		}
		
		// Tries to follow the player
		else {
			if (this.xSpeed != 0 && playerY < this.y + this.ySize && this.y - (this.ySize * 2) < playerY) {
				if (playerX < this.x) {
					this.x -= Math.abs(this.xSpeed * 1.5)
				}
				else if (playerX > this.x) {
					this.x += Math.abs(this.xSpeed * 1.5)
				}
			}
			else if (this.ySpeed != 0 && playerX > this.x - this.xSize && this.x + (this.xSize * 2) > playerX) {
				if (playerY < this.y) {
					this.y -= Math.abs(this.ySpeed * 1.5)
				}
				else if (playerY > this.y) {
					this.y += Math.abs(this.ySpeed * 1.5)
				}
				
			}
			
		}
		
		// Enforces object X boundaries by inverting speed
		if (this.x < 0 || this.x > canvasSize) {
			this.xSpeed = -this.xSpeed;
		}
		
		// Enforces object Y boundaries by inverting speed
		if (this.y < 0 || this.y > canvasSize) {
			this.ySpeed = -this.ySpeed;
		}
	
		// // Enforces object X boundaries
		// if (this.x < 0) {
		// 	this.x += canvasSize;
		// }
		// else if (this.x > canvasSize) {
		// 	this.x -= canvasSize;
		// }
		// 
		// // Enforces object Y boundaries
		// if (this.y < 0) {
		// 	this.y += canvasSize;
		// }
		// else if (this.y > canvasSize) {
		// 	this.y -= canvasSize;
		// }
	}
	
	resetPosition() {
		this.x = this.xOrigin;
		this.y = this.yOrigin;
	}
	
}

class HealingTriangle {
	
	constructor(x, y, healingAmount) {
		this.x = x;
		this.y = y;
		this.healingAmount = healingAmount;
		
		this.xOrigin = x;
		this.yOrigin = y;
		this.expended = false;
	}
	
	collect() {
		playerHealth += this.healingAmount;
	}
	
}

const baseCanvasSize = 600;
var canvasSize = baseCanvasSize;

const playerSpeed = 4;
const playerSize = 25;
var playerX = 45;
var playerY = 65;

const playerStartingHealth = 3;
var playerHealth = 3;

const exitSize = 40;
var exitX = 135;
var exitY = 135;

var victory = false;
var victoryCountdown = 120;
var level = 1;

var defeat = false;
var defeatCountdown = 120;

var exitLoop = 0;

const obstaclesPerLevel = 2;
const diagonalObstaclesPerLevel = 2;
const stationaryObstaclesPerLevel = 3;
const smartObstaclesPerLevel = 1;
const smartDiagonalObstaclesPerLevel = 1;

var obstacleCount = 2;
var obstacles = [];

var healingProgressAddedPerLevel = 0.4;
var healingProgress = 0;
var healingTriangleHealAmount = 1;
var heals = [];

var hurtDisplayInvincibility = 0;

var shapeVariationProgress = 0;
var shapeVariation = 0;

function setup() {	
	resetGame();
	
	
	// Plays music
	// music.setVolume(0.5);
	// music.loop();
}

function placeExit() {
	// Places the exit at the bottom right. I added 10% of the canvas size on each edge as padding.
	exitX = (canvasSize * 0.8) + ((Math.random() - 0.5) * canvasSize * 0.1);
	exitY = (canvasSize * 0.8) + ((Math.random() - 0.5) * canvasSize * 0.1);
}
	

function addRandomizedMovingObstacles(amount, smart) {
	
	var speedFactor = (canvasSize / 150);
	
	for (let i = 0; i < amount; i++) {
		var xSpeed = 0;
		var ySpeed = 0;
		var red = 0;
		var green = 0;
		var blue = 0;
		var width = 70 + (Math.random() * 20);
		var height = width;
		
		if (Math.random() > 0.5) {
			xSpeed = (speedFactor + ((Math.random() * speedFactor)) * (Math.random() - 0.5));
			green = (Math.random() * 125) + 120;
			height *= 0.5;
		}
		else {
			ySpeed = (speedFactor + ((Math.random() * speedFactor)) * (Math.random() - 0.5));
			blue = (Math.random() * 125) + 120;
			width *= 0.5;
		} 
		
		var objectToAdd = new Obstacle(
								red,
								green, 
								blue,
								(canvasSize * 0.5) + ((Math.random() - 0.5) * canvasSize * 0.3), 
								(canvasSize * 0.5) + ((Math.random() - 0.5) * canvasSize * 0.3), 
								width,
								height,							
								xSpeed, 
								ySpeed,
								smart
								);
		
		obstacles.push(objectToAdd);
	}
	
}

function addRandomizedMovingDiagonalObstacles(amount, smart) {
	
	var speedFactor = (canvasSize / 150);
	
	for (let i = 0; i < amount; i++) {
		var xSpeed = (speedFactor + (Math.random() * speedFactor)) * (Math.random() - 0.5);
		var ySpeed = (speedFactor + (Math.random() * speedFactor)) * (Math.random() - 0.5);
			
		var red = (Math.random() * 125) + 120;
		var green = 0;
		var blue = 0;
		
		var width = 40 + (Math.random() * 20);
		var height = 40 + (Math.random() * 20);
		
		var objectToAdd = new Obstacle(
								red,
								green, 
								blue,
								(canvasSize * 0.7) + ((Math.random() - 0.5) * canvasSize * 0.3), 
								(canvasSize * 0.7) + ((Math.random() - 0.5) * canvasSize * 0.3), 
								width,
								height,							
								xSpeed, 
								ySpeed,
								smart
								);
		
		obstacles.push(objectToAdd);
	}
	
}

function addRandomizedStationaryObstacles(amount) {
	
	for (let i = 0; i < amount; i++) {
			
		var red = (Math.random() * 125) + 120;
		var green = (Math.random() * 125) + 120;
		var blue = (Math.random() * 125) + 120;
		
		var width = 100 + (Math.random() * 25);
		var height = 100 + (Math.random() * 25);
		
		var objectToAdd = new Obstacle(
								red,
								green, 
								blue,
								(canvasSize * Math.random()), 
								(canvasSize * Math.random()), 
								width,
								height,							
								0, 
								0,
								false
								);
		
		obstacles.push(objectToAdd);
	}
	
}

function placeHealing(amount) {
	for (let i = 0; i < amount; i++) {
			
		var healingToAdd = new HealingTriangle(
								(canvasSize * Math.random()), 
								(canvasSize * Math.random()), 
								healingTriangleHealAmount
								);
		
		heals.push(healingToAdd);
	}
}

function resetGame() {
	
	// Clears and adds obstacles
	obstacles = [];
	addRandomizedMovingObstacles(obstacleCount, false);
	
	// Clears heals and healing progress
	heals = [];
	healingProgress = 0;
	
	// Resets the player and gives invincibility
	playerX = 45;
	playerY = 65;
	playerHealth = playerStartingHealth;
	invincibility = 60;
	
	// Sets level to 1
	level = 1;
	
	// Resets canvas size
	canvasSize = baseCanvasSize;
	createCanvas(canvasSize, canvasSize);
	
	// Places exit
	placeExit();
	
}

function progressLevel() {
	
	level += 1;
	
	if (level % 5 == 0) {
		addRandomizedMovingDiagonalObstacles(smartObstaclesPerLevel, true);
	}
	
	else if (level % 4 == 0) {
		addRandomizedMovingObstacles(smartDiagonalObstaclesPerLevel, true);
	}
	
	else if (level % 3 == 0) {
		addRandomizedStationaryObstacles(stationaryObstaclesPerLevel);
	}
	
	else if (level % 2 == 0) {
		addRandomizedMovingDiagonalObstacles(diagonalObstaclesPerLevel, false);
	}
	
	else {
		addRandomizedMovingObstacles(obstaclesPerLevel, false);
	}
		
	// Removes all heals
	heals = [];
	
	// Adds healing progress
	healingProgress += healingProgressAddedPerLevel;
	
	if (healingProgress >= 1) {
		placeHealing(Math.floor(healingProgress));
		healingProgress -= Math.floor(healingProgress);
	}
	
	
	placeExit();
	
	// Resets player position
	playerX = 45;
	playerY = 65;
	
	// Resets obstacle position all obstacles
	for (let i = 0; i < obstacles.length; i++) {
		obstacles[i].resetPosition();
	}
	
	invincibility = 60;
	
	if (canvasSize < 1000) {
		canvasSize += 100;
	}
	createCanvas(canvasSize, canvasSize);
}

function drawPlayer() {
	// Draws player
	
	
	var sizeJitter = 0;
	
	if (shapeVariation % 2 == 0) {
		sizeJitter = 4;
	}
	
	// Draws player
	
	if (hurtDisplayInvincibility % 10 == 3 || hurtDisplayInvincibility % 10 == 2 || hurtDisplayInvincibility % 10 == 1) {
		fill(255, 0, 0);
		circle(playerX, playerY, (playerSize + sizeJitter) * 1.2);
	}
	else {
		fill(0, 0, 255);
		circle(playerX, playerY, playerSize + sizeJitter);
	}
	
	
	textSize(12);
	text("HP: " + playerHealth, playerX - (playerSize * 0.5) - 3, playerY - (playerSize * 0.85));
}

function drawHealingTriangle(healingAmount) {	
	// Draws healing triangles
	for (let i = 0; i < heals.length; i++) {
			if (heals[i].expended == false) {
			fill(255, 0, 0);
			triangle(heals[i].x - 5, heals[i].y + 5, heals[i].x + 5, heals[i].y + 5, heals[i].x, heals[i].y - 5);
			
			
			fill(120, 25, 25);
			textSize(12);
			text("+" + heals[i].healingAmount + " HP", heals[i].x - 4, heals[i].y);			
		}
	}
}

function drawObstacles() {
	
	// Draws obstacles
	for (let i = 0; i < obstacles.length; i++) {
		
		// Builds various jitters
		var variation = i + Math.abs(shapeVariation);
		var xJitter = 0;
		var yJitter = 0;
		var xSizeJitter = 0;
		var ySizeJitter = 0;
		
		if (variation % 12 == 0) {
			xJitter += 3;
		}
		
		if (variation % 11 == 0) {
			yJitter -= 3;
		}
		
		if (variation % 10 == 0) {
			xSizeJitter += 3;
			xJitter -= 1;
		}
		
		if (variation % 9 == 0) {
			ySizeJitter += 3;
			yJitter -= 1;
		}
		
		if (variation % 8 == 0) {
			xJitter -= 2;
		}
		
		if (variation % 7 == 0) {
			yJitter += 2;
		}
		
		if (variation % 6 == 0) {
			xSizeJitter -= 3;
			xJitter += 1;
		}
		
		if (variation % 5 == 0) {
			ySizeJitter -= 3;
			yJitter += 1;
		}
		
		
		fill(obstacles[i].colorR, obstacles[i].colorG, obstacles[i].colorB);
		rect(
			obstacles[i].x + xJitter, 
			obstacles[i].y + yJitter, 
			obstacles[i].xSize + xSizeJitter, 
			obstacles[i].ySize + ySizeJitter
			);
		
		if (obstacles[i].detection == true) {
			fill(obstacles[i].colorR * 0.25, obstacles[i].colorG * 0.25, obstacles[i].colorB * 0.25);
			rect(
				obstacles[i].x + xJitter + obstacles[i].xSize * 0.1, 
				obstacles[i].y + yJitter + obstacles[i].ySize * 0.1, 
				(obstacles[i].xSize + xSizeJitter) * 0.8, 
				(obstacles[i].ySize + ySizeJitter) * 0.8
				);
		}
			
	}
}

function drawExit() {
	
	
	var sizeJitter = 0;
	
	if (shapeVariation % 2 == 0) {
		sizeJitter = 4;
	}
	
	
	fill(255, 0, 0);
	circle(exitX, exitY, exitSize + sizeJitter);
	textSize(24);
	text("Exit", exitX - (exitSize * 0.5), exitY - (exitSize * 0.85));
	
}

function drawBorder() {
	
	if (hurtDisplayInvincibility % 10 == 3 || hurtDisplayInvincibility % 10 == 2 || hurtDisplayInvincibility % 10 == 1) {
		fill(255, 0, 0);
	}
	else {
		fill(0 + Math.floor(Math.abs(shapeVariation) * 3), 0 + Math.floor(Math.abs(shapeVariation) * 3), 0 + Math.floor(Math.abs(shapeVariation) * 3));
	}
	
	var sizeJitter = 0;
	
	if (shapeVariation % 3 == 0) {
		sizeJitter = 1;
	}
	
	else if (shapeVariation % 7 == 0) {
		sizeJitter = -1;
	}
	
	// Top
	rect(0, 0, canvasSize, 15 + sizeJitter);
	
	// Right
	rect(canvasSize - (15 + sizeJitter), 0, 15 + sizeJitter, canvasSize);
	
	// Bottom
	rect(0, canvasSize - (15 + sizeJitter), canvasSize, 15 + sizeJitter);
	
	// Left
	rect(0, 0, 15 + sizeJitter, canvasSize);
	
}

function drawInfo() {
	
	fill(255 - Math.floor(Math.abs(shapeVariation) * 3), 255 - Math.floor(Math.abs(shapeVariation) * 3), 255 - Math.floor(Math.abs(shapeVariation) * 3));
	textSize(12 + Math.floor(Math.abs(shapeVariation) / 5));
	text("HP: " + round(playerHealth) + ". Level " + round(level), 10, 11 + Math.floor(Math.abs(shapeVariation) / 5));
}

function drawBackground() {
	background(120 + Math.abs(shapeVariation * 3));
}

function spawnClickObject(x, y) {
	
	console.log("Canvas clicked at:", x, y);
	var xSpeed = 0;
	var ySpeed = 0;
	
	// var speedFactor = (canvasSize / 150);
	// 
	// if (Math.random() > 0.75) {
	// 	xSpeed = (speedFactor + (Math.random() * speedFactor)) * (Math.random() - 0.5);
	// }
	// else if (Math.random() > 0.75) {
	// 	ySpeed = (speedFactor + (Math.random() * speedFactor)) * (Math.random() - 0.5);
	// }            
	// else {       
	// 	xSpeed = (speedFactor + (Math.random() * speedFactor)) * (Math.random() - 0.5);
	// 	ySpeed = (speedFactor + (Math.random() * speedFactor)) * (Math.random() - 0.5);
	// }
	
	var width = 30 + (Math.random() * 60);
	var height = 30 + (Math.random() * 60);
	
	var red = Math.random() * 255;
	var green = Math.random() * 255;
	var blue = Math.random() * 255;
	
	var objectToAdd = new Obstacle(
							red,
							green, 
							blue,
							x, 
							y, 
							width,
							height,							
							xSpeed, 
							ySpeed,
							false
							);
	
	obstacles.push(objectToAdd);
	
}

function captureAndApplyPlayerMovement() {
	
	// X and Y movement are separate to allow diagonal movement
	
	if (defeat == false) {
		// X Movement
		if (keyIsDown(LEFT_ARROW)) {
			playerX -= playerSpeed;
		}
		else if (keyIsDown(RIGHT_ARROW)) {
			playerX += playerSpeed;
		}
		
		// Y Movement
		if (keyIsDown(UP_ARROW)) {
			playerY -= playerSpeed;
		}
		else if (keyIsDown(DOWN_ARROW)) {
			playerY += playerSpeed;
		}
	}
	
	
		
	// Enforces object X boundaries by forcing a movement backwards
	if (playerX < 0) {
		playerX += 5 * playerSpeed;
	}
	
	if (playerX > canvasSize) {
		playerX -= 5 * playerSpeed;
	}
	
	// Enforces object Y boundaries by forcing a movement backwards
	if (playerY < 0) {
		playerY += 5 * playerSpeed;
	}
	
	if (playerY > canvasSize) {
		playerY -= 5 * playerSpeed;
	}
	
	
	
	// // Enforces player X boundaries
	// if (playerX < 0) {
	// 	playerX += canvasSize;
	// }
	// else if (playerX > canvasSize) {
	// 	playerX -= canvasSize;
	// }
	// 
	// // Enforces player Y boundaries
	// if (playerY < 0) {
	// 	playerY += canvasSize;
	// }
	// else if (playerY > canvasSize) {
	// 	playerY -= canvasSize;
	// }
}

function applyObstacleMovement() {
	if (defeat == false && victory == false) {
		for (let i = 0; i < obstacles.length; i++) {
			obstacles[i].move();
		}
	}
}

function checkObstacleCollision() {
	
	// Checks collision with obstactles. 
	// I used square logic for the player as circles will be more expensive with high object counts.
	if (defeat == false && victory == false) {
		if (invincibility <= 0) {
			for (let i = 0; i < obstacles.length; i++) {
				
				var obstacle = obstacles[i];
				
				if ((playerX > obstacle.x && playerX < obstacle.x + obstacle.xSize)
					&& (playerY > obstacle.y && playerY < obstacle.y + obstacle.ySize)) {
						playerHealth -= 1;
						invincibility = 60;
						hurtDisplayInvincibility = 70;
						if (playerHealth <= 0) {
							defeat = true;
						}
				}
			}
		} else {
			invincibility -= 1;
		}
	}
	
	if (hurtDisplayInvincibility > 0) {
		hurtDisplayInvincibility -= 1;
	}
}

function checkHealingCollision() {
	
	// Checks collision with healing. 
	// I used square logic for the player as circles will be more expensive with high healing counts.
	if (defeat == false && victory == false) {
		for (let i = 0; i < heals.length; i++) {
			
			var heal = heals[i];
			
			if (heal.expended == false) {
			
				if ((heal.x + 20 > playerX && heal.x - 20 < playerX)
					&& (heal.y + 20> playerY && heal.x - 20 < playerY)) {
						playerHealth += heal.healingAmount;
						invincibility = 10;
						heal.expended = true;
				}
			}
		}
		
	}
}
	
function victoryDefeatLogicAndDisplay() {
	
	// Draws victory text and countdown. Implements countdown as well.
	if (victory == true) {	
		fill(255, 255, 255);
		textSize(32);
		text("Level " + round(level) + " completed! " + round((victoryCountdown + 60) / 60), (canvasSize * 0.25), canvasSize * 0.5);
		
		victoryCountdown -= 1;
		
		if (victoryCountdown <= 0) {
			victory = false;
			defeat = false;
			progressLevel();
			victoryCountdown = 120;
		}
	}
	else if (defeat == true) {
		fill(255, 0, 0);
		textSize(32);
		text("Level " + round(level) + " failed! Restarting in: " + round((defeatCountdown + 60) / 60), (canvasSize * 0.25), canvasSize * 0.5);
		
		defeatCountdown -= 1;
		
		if (defeatCountdown <= 0) {
			defeat = false;
			victory = false;
			defeatCountdown = 120;
			resetGame();
		}
	}
}

function checkPlayerVictoryStatus() {
	
	// Checks player collision with exit
	if (Math.hypot(playerX - exitX, playerY - exitY) <= (playerSize + exitSize)) {
		victory = true;
	}
	
}

function updateShapeVariation() {
	shapeVariationProgress += 1;
	
	if (shapeVariationProgress >= 75) {
		shapeVariationProgress = 0;
		shapeVariation += 1;
		
		if (shapeVariation > 10) {
			shapeVariation = -10;
		}
	}
	
	
}


function draw() {
	
	// Attempts to play music. I couldn't get it working :(
	// loopMusic();
	
	// Draws background
	drawBackground();
	
	
	// Checks if the player has won.
	// This is separate from the victory/defeat logic because it would draw text behind objects if it was this early
	checkPlayerVictoryStatus();
	
	// Draws player
	drawPlayer();
	
	// Draws objects
	drawObstacles();
	
	// Draws healing
	drawHealingTriangle();
	
	// Draws exit
	drawExit();
	
	// X and Y movement for the player 
	captureAndApplyPlayerMovement();
	
	
	// Moves all obstacles
	applyObstacleMovement();
	
	// Border display
	drawBorder();
	
	// Victory/defeat display and logic
	victoryDefeatLogicAndDisplay();
	
	// Checks healing collision 
	checkHealingCollision();
	
	// Checks obstacle collision 
	checkObstacleCollision();
	
	
	// Coordinate tracker
	drawInfo();
	
	// Updates shape variation
	updateShapeVariation();
	
	
}

// function mouseClicked() {
// 	spawnClickObject(mouseX, mouseY);
// }
