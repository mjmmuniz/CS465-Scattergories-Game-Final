// alphabet die component
// icosahedron die with letter of game in center

import dieImg from '../../assets/alphaDie.png';
import '../styles/dice.css';

// passed in game letter to display on top of die image
export default function AlphabetDie({ letter, isRolling=false }) {
    return (
        <div className={`alpha-die ${isRolling ? 'die-roll' : ''}`}>
            <img
                src={dieImg}
                alt={'Icosahedron die with letter of game in center'}
                className={'die-img'}
            />
            <strong className='die-letter'>{letter}</strong>
        </div>
    );
}
