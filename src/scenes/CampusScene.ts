import Phaser from 'phaser';
export class CampusScene extends Phaser.Scene {
  private actor!: Phaser.GameObjects.Rectangle;
  private shadow!: Phaser.GameObjects.Ellipse;
  private keys!: Phaser.Types.Input.Keyboard.CursorKeys;
  private held = new Map<number,string>();
  private groundY=330;
  private jumpTime=0;
  constructor(){super('campus');}
  create(){
    this.held.clear(); this.jumpTime=0; this.groundY=330;
    this.add.rectangle(480,130,960,260,0x91a9bf);
    this.add.rectangle(480,150,650,190,0xcac4b4);
    for(let i=0;i<10;i++) this.add.rectangle(200+i*62,130,35,55,0x516c82);
    this.add.rectangle(480,390,960,300,0x87958c);
    this.add.text(24,20,'SCN-01 中央廣場｜開發原型',{fontSize:'24px',color:'#ffffff'});
    this.shadow=this.add.ellipse(480,330,44,14,0x243344,0.45);
    this.actor=this.add.rectangle(480,300,32,60,0xf4f0df);
    this.add.text(24,58,'方向鍵／觸控移動・Space 跳躍',{fontSize:'18px',color:'#ffffff'});
    this.keys=this.input.keyboard!.createCursorKeys();
    const controls=[['←',65,445,'left'],['→',165,445,'right'],['↑',115,395,'up'],['↓',115,495,'down'],['J',865,455,'jump']] as const;
    for(const [label,x,y,action] of controls){
      const b=this.add.circle(x,y,24,0x26394b,0.85).setStrokeStyle(2,0xffffff).setInteractive();
      this.add.text(x,y,label,{fontSize:'24px'}).setOrigin(0.5);
      b.on('pointerdown',(p:Phaser.Input.Pointer)=>{this.held.set(p.id,action);if(action==='jump'&&this.jumpTime===0)this.jumpTime=0.001;});
      b.on('pointerout',(p:Phaser.Input.Pointer)=>this.held.delete(p.id));
    }
    this.input.on('pointerup',(p:Phaser.Input.Pointer)=>this.held.delete(p.id));
    this.input.on('pointerupoutside',(p:Phaser.Input.Pointer)=>this.held.delete(p.id));
    this.game.events.on(Phaser.Core.Events.BLUR,this.clearInput,this);
    this.events.once(Phaser.Scenes.Events.SHUTDOWN,()=>this.game.events.off(Phaser.Core.Events.BLUR,this.clearInput,this));
  }
  private clearInput(){this.held.clear();}
  update(_time:number,delta:number){
    const dt=Math.min(delta,50)/1000;
    const has=(a:string)=>[...this.held.values()].includes(a);
    let x=Number(this.keys.right.isDown||has('right'))-Number(this.keys.left.isDown||has('left'));
    let y=Number(this.keys.down.isDown||has('down'))-Number(this.keys.up.isDown||has('up'));
    const len=Math.hypot(x,y);if(len>1){x/=len;y/=len;}
    this.actor.x=Phaser.Math.Clamp(this.actor.x+x*210*dt,20,940);
    this.groundY=Phaser.Math.Clamp(this.groundY+y*150*dt,275,420);
    if(Phaser.Input.Keyboard.JustDown(this.keys.space)&&this.jumpTime===0)this.jumpTime=0.001;
    let height=0;
    if(this.jumpTime>0){this.jumpTime+=dt;if(this.jumpTime>=0.65)this.jumpTime=0;else height=Math.sin(Math.PI*this.jumpTime/0.65)*85;}
    this.actor.y=this.groundY-30-height;
    this.shadow.setPosition(this.actor.x,this.groundY);
  }
}
