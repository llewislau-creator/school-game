import Phaser from 'phaser';
import { CampusScene } from './scenes/CampusScene';
import './style.css';
new Phaser.Game({type:Phaser.AUTO,parent:'game',width:960,height:540,backgroundColor:'#26394b',scale:{mode:Phaser.Scale.FIT,autoCenter:Phaser.Scale.CENTER_BOTH},input:{activePointers:4},scene:[CampusScene]});
