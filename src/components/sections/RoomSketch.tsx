import type { ComponentType } from 'react';
import { Icon } from '@/components/common/Icon';
import type { Room } from '@/types';

const wall = 'var(--color-paper)';
const shade = 'var(--color-paper-3)';
const roof = 'var(--sketch-roof)';
const glass = 'var(--sketch-glass)';
const sun = 'var(--color-accent)';

function Landscape({ sunset, twin }: { sunset: boolean; twin: boolean }) {
  return (
    <>
      <g
        transform={twin ? 'translate(483 65) scale(.8)' : sunset ? 'translate(457 73)' : 'translate(122 72)'}
        stroke={sun}
      >
        <circle r="31" fill={sun} fillOpacity=".14" strokeWidth="1.6" />
        {Array.from({ length: 19 }, (_, i) => (
          <path
            key={i}
            transform={`rotate(${(i * 360) / 19})`}
            d={i % 2 ? 'M0-38v-6' : 'M0-39v-11'}
            strokeWidth="1.5"
          />
        ))}
      </g>
      <g strokeWidth="1.6" opacity=".55">
        <path
          d="M-5 131Q20 105 59 111L92 94Q121 81 159 112L225 131 288 100 315 103Q381 65 427 103L468 118Q519 88 542 96L605 69V280H-5Z"
          fill={shade}
        />
        <path
          d="M-8 164Q29 137 87 144T196 130Q220 119 275 147T387 146Q418 137 473 155L553 124Q578 112 607 127V300H-8Z"
          fill={glass}
        />
        <path d="M3 143l34-17 23-1m-42 23 27-13m57-33 11-3 17 4m371 25 34-14 23-2m-5-6 30-15m-22 49 33-10M11 172l35-12 27 2m413 11 43-16 29-4" />
      </g>
      <path d="M-5 282Q90 264 211 286T404 278Q533 258 605 279V370H-5Z" fill={shade} stroke="none" />
      <path
        d="M30 300q76-10 154 0t139-1 151-6l93 9M121 321l62-4m21 0h41m-55 11 108-1m37-15 77-2 51 3m-82 11 45 1m-151 15 56-1"
        opacity=".55"
        strokeWidth="1.5"
      />
      <g
        transform={twin ? 'translate(277 47) scale(.75)' : sunset ? 'translate(95 67)' : 'translate(395 66)'}
        strokeWidth="2.3"
      >
        <path d="M0 0q13-2 19 8Q22-2 35-5m15-12q9-2 15 5 4-9 13-9m-3 34q7-3 13 4 3-7 10-8" />
      </g>
    </>
  );
}

function Tree({ flip = false }: { flip?: boolean }) {
  return (
    <g transform={flip ? 'translate(601 17) scale(-.87 .93)' : 'translate(-12 0)'}>
      <path
        fill={glass}
        d="M-5 191Q-6 115 11 107 5 80 30 77 27 54 52 65 65 42 81 70 108 65 101 87 130 103 103 120 112 136 95 141 79 161 65 147 55 173 28 159L0 199Z"
      />
      <path fill={roof} d="M23 291Q46 201 39 156L14 118 42 146 53 104 52 159 88 111 90 117 55 172Q43 203 49 291Z" />
      <path
        strokeWidth="1.8"
        d="M42 177l-9 31-19-15m61-69 2-35m-44 36-4-15m31-25q0-10 12-9m8 10q9-6 12 3m-70 7q1-10 12-7m1 15q8-10 14-4m31 36 8-5m-63 11-5-6m72-25 8-9"
      />
    </g>
  );
}

function Shrub({ x, y, size }: { x: number; y: number; size: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`} strokeWidth="2.1">
      <path
        d="M-47 0Q-52-27-34-23Q-43-46-21-39Q-18-56-5-45Q7-65 15-41Q36-52 30-30Q49-37 44-18Q60-15 51 1"
        fill={glass}
      />
      <path d="M-36-4l-6-11m14 8-2-21 10 11m10 10-4-29 8 13M4-5l6-28 3 17m9 9 5-14m7 14 6-5M-59 1q40-5 119 0M-26 8l40-2" />
    </g>
  );
}

function Railing({ width, height = 31 }: { width: number; height?: number }) {
  const count = Math.ceil(width / 36);
  return (
    <g fill="none">
      <path d={`M0 0h${width}M0 ${height}h${width}`} strokeWidth="3.5" />
      <path d={`M0 10h${width}M0 20h${width}`} strokeWidth="1.5" />
      {Array.from({ length: count + 1 }, (_, i) => (
        <path key={i} d={`M${(i * width) / count} 0v${height}`} />
      ))}
    </g>
  );
}

function AFrame() {
  return (
    <g>
      <path fill={wall} d="M-88 150l32-34L5 0l65 150v65H-88Z" />
      <path fill={glass} d="M-67 215v-65L0 0l69 150v65Z" />
      <path fill={wall} d="M-129 125-60-18 0 0-67 152Z" />
      <path d="M-121 124l69-139m-56 145 69-141m-56 146 70-141m-56 147L-13-3" strokeWidth="1.4" opacity=".7" />
      <path d="M-73 150 0-6l75 157-8 4L0 13l-65 141Z" fill={roof} />
      <path d="M-65 153l32-39h66l34 39M-34 114v101m68-101v101M0 115v100m-64-42h30m69 0h32" strokeWidth="4" />
      <path
        d="M-13 86 9 54m-10 33 12-16m-33 77 13-18m20 57 15-23M-56 166l11-15m89 14 9-12"
        stroke={wall}
        strokeWidth="3"
      />
      <path d="M-6 166v11m12-11v11M-91 164l19 10m-18 1 20 10" strokeWidth="2" />
    </g>
  );
}

function SmallCottages() {
  return (
    <g>
      <g transform="translate(425 54)">
        <AFrame />
      </g>
      <g transform="translate(227 55)">
        <AFrame />
      </g>
      <path d="M128 267H500l26 13H103Z" fill={roof} />
      <path d="M103 280h423v7H103zM119 287v26h6v-26m117 0v20h6v-20m130 0v22h6v-22m115 0v22h6v-22" fill={wall} />
      <g transform="translate(104 247)">
        <Railing width={421} height={33} />
      </g>
      <path d="M104 247l26-14v34m395-20-26-14v34M310 287l-26 34m74-34-26 34m-42-6h46m-40-8h46m-40-8h46m-40-7h46" />
    </g>
  );
}

function Cottage() {
  return (
    <g>
      <path d="M96 148l111-93 131 28-116 93Z" fill={roof} />
      {Array.from({ length: 10 }, (_, i) => (
        <path key={i} d={`M${108 + i * 12} ${150 + i * 2.7}l110-91`} strokeWidth="1.3" />
      ))}
      <path fill={shade} d="M109 151l116 22v84l-116-27Z" />
      <path fill={wall} d="M225 174 338 78l106 98v81H225Z" />
      <path fill={roof} d="M211 171 338 69l120 104-8 6-112-93-120 94Z" />
      <path d="M262 164h148m-73-75v75M276 150h119" />
      <path d="M247 178h79v77h-79zM346 178h79v77h-79Z" fill={glass} />
      <path d="M286 178v77m100-77v77M124 174l33 7v35l-33-8Z" fill={glass} />
      <path d="M255 213l17-21m-13 28 12-15m88 9 16-20m24 30 13-17" stroke={wall} />
      <path d="M124 234v57h7v-56m82 18v61h8v-61m199 0v47h7v-47m28 8v44h7v-44M288 279v30h7v-30" fill={roof} />
      <path fill={roof} d="M225 252h219l38 22H190Z" />
      <path fill={wall} d="M190 274h292v8H190Z" />
      <g transform="translate(284 222)">
        <path fill={wall} d="M-26 0h52v6h-52zM-8-10H7V0H-8zM8-8q11 1 0 6M-31-8l-10-7v25h15M35-14v24H22" />
        <path d="M0 6v24M-41 9v21m14-20v20m62-21v21m-13-20v20M-3-16q5-4 0-9" />
      </g>
      <g transform="translate(191 243)">
        <Railing width={177} />
      </g>
      <g transform="translate(434 243)">
        <Railing width={47} />
      </g>
      <path d="M191 243l35-22v31m255-9-37-22v31M368 243l46 46v30m20-76 46 46v30M368 281l46 40h66l-46-40m-57 8h66m-57 8h66m-57 8h66m-57 8h66" />
    </g>
  );
}

function DormBay() {
  return (
    <g>
      <path fill={glass} d="M16 110h194v28H16zM9 184h42v72H9zM62 179h127v86H62zM201 185h17v54h-17Z" />
      <path d="M111 110v28M30 184v72M9 222h42m43-43v86m31-86v86m32-86v86m-38-46v12m12-12v12" strokeWidth="3.3" />
      <path d="M65 181q17 29 0 81m9-81q14 31 0 81m113-81q-17 33 0 81m-9-81q-14 33 0 81" stroke={wall} strokeWidth="4" />
      <path d="M31 133l15-18m-5 19 10-11m108 10 13-17M102 211l15-21m22 54 12-18m-126-12 12-17" stroke={wall} />
      <path d="M77 240h37v10H77m4 1v8m29-8v8M139 240h37v10h-37zm4 11v8m30-8v8" fill={wall} strokeWidth="1.8" />
      <path d="M44 169h16m49 0h16m49 0h16" stroke={sun} strokeWidth="4" />
    </g>
  );
}

function Dormitory() {
  return (
    <>
      <path d="M72 94h456v179H72z" fill="var(--sketch-ochre)" />
      <path d="M48 82h504v6l-20 12H68L48 88ZM48 88h504" fill={glass} />
      <g transform="translate(72 0)">
        <DormBay />
      </g>
      <g transform="translate(528 0) scale(-1 1)">
        <DormBay />
      </g>
      <path fill={wall} d="M58 279h484v15H58zM544 283h12v8h10v7h-24" />
      <path d="M72 265h456l18 14H54Z" fill={roof} />
      <path d="M58 162h6v116h-6zm239 0h6v116h-6zm239 0h6v116h-6z" fill={glass} />
      <path d="M71 141h458l26 15H45ZM45 156h510v7H45Z" fill={glass} />
      {Array.from({ length: 36 }, (_, i) => (
        <path key={i} d={`M${77 + i * 12.7} 142l${(i - 17.5) * 1.12} 13`} strokeWidth="1.4" />
      ))}
      <path d="M67 301l121-1m31-1h28m168 2 93 1" strokeWidth="1.6" />
    </>
  );
}

function Duplex() {
  return (
    <>
      <path d="M114 155l105-95 129 27 126 85v120H214l-100-43Z" fill={wall} />
      <path d="M114 155l100 21v116l-100-43Z" fill={shade} />
      <path d="M92 153 217 42l134 23-139 114Z" fill={glass} />
      {Array.from({ length: 12 }, (_, i) => (
        <path key={i} d={`M${99 + i * 10} ${154 + i * 2}l${124 + i} -109`} strokeWidth="1.4" />
      ))}
      {Array.from({ length: 9 }, (_, i) => (
        <path key={i} d={`M${105 + i * 12.5} ${142 - i * 11}l${121 + i} 25`} strokeWidth="1.5" />
      ))}
      <path d="M203 174 351 61l139 112-7 9L351 74 210 183Z" fill={roof} />
      <path fill={glass} d="M285 147l66-52 66 52ZM243 159h200v57H243zM244 230h201v61H244zM133 178l50 12v32l-50-14Z" />
      <path d="M351 98v49M312 129h79M277 160v55m43-55v55m46-55v55m43-55v55m-116 16v59m50-59v59m50-59v59M216 217l-32-9m-51-13-19-5" />
      <path fill={roof} d="M202 214h284v9H202zM197 292h294v8H197z" />
      <g transform="translate(203 183)">
        <Railing width={283} />
      </g>
      <path d="M240 224v67m210-67v67M226 304h245m-228 7h210" strokeWidth="4" />
      <path d="M258 266l17-23m35 38 19-27m26 9 10-14m51 20 15-22" stroke={wall} />
    </>
  );
}

function DeluxeRoom() {
  return (
    <>
      <path fill={wall} d="M73 76h454v217H73Z" />
      <path fill={glass} d="M342 94h163v173H342Z" />
      <path d="M345 181q50-54 82-19t74-8m-156 58q50-35 89-19t67 2M423 94v173M340 97q54 78 11 171h-13m168-171q-54 78-11 171h13" />
      <path fill={roof} d="M119 152h185v92H119z" />
      <path d="M153 153v85m41-85v85m40-85v85m40-85v85M97 239h231" />
      <path d="M138 231q-8-43 6-44l56 1q11 0 8 39m9-2q-3-38 8-38h53q8 0 14 36" fill={wall} />
      <path fill={wall} d="M120 221h184l109 41v36H95v-36Z" />
      <path fill={glass} d="M104 249h275l34 13v36H95v-36Z" />
      <path d="M95 262h318M120 298v13m271-13v13M121 270v21m12-21v11m245-11v14m11-14v18" />
      <path
        d="M98 79v68l-16 28h32l-16-28M319 79v68l-16 28h32l-16-28M185 98h58v37h-58zM187 129l17-18 11 12 9-7 16 15"
        fill={roof}
      />
      <path d="M69 313h467M460 287h37l-6 27h-26zm17 0q-3-35 16-46-1 24-16 39-24-10-23-27 16 6 23 27" fill={glass} />
    </>
  );
}

const scenes: Partial<Record<Room['art'], ComponentType>> = {
  'stay-a-frame': SmallCottages,
  'stay-cottage': Cottage,
  'stay-dorm': Dormitory,
  'stay-duplex': Duplex,
  'stay-room': DeluxeRoom,
};

export function RoomSketch({ room }: { room: Room }) {
  const Scene = scenes[room.art];
  if (!Scene) return <Icon name={room.art} size={112} />;
  const indoor = Scene === DeluxeRoom;
  return (
    <svg
      className="room-sketch"
      viewBox="0 0 600 360"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      role="img"
      aria-label={`Illustration of the ${room.name}`}
    >
      {!indoor && (
        <>
          <Landscape sunset={Scene === Cottage} twin={Scene === SmallCottages} />
          <g
            transform={
              Scene === Dormitory
                ? 'translate(-13 -22) scale(.95 1.08)'
                : Scene === Cottage
                  ? 'translate(0 103) scale(.72 .65)'
                  : undefined
            }
          >
            <Tree />
          </g>
          <g transform={Scene === SmallCottages ? 'translate(90 90) scale(.85 .7)' : undefined}>
            <Tree flip />
          </g>
        </>
      )}
      <Scene />
      {indoor ? (
        <path
          d="M22 323h71m-19 9h125m239-7h125m-205 13h105M47 298h40m431-7h38M65 68h470M138 314l-17 15h262l-16-15M160 321h178"
          strokeWidth="1.7"
        />
      ) : (
        <>
          <Shrub x={26} y={314} size={1.35} />
          <Shrub x={88} y={319} size={0.69} />
          <Shrub x={585} y={313} size={1.42} />
          <Shrub x={528} y={322} size={0.66} />
        </>
      )}
    </svg>
  );
}
