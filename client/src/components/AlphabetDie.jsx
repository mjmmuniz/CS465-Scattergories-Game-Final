import dieImg from '../../assets/alphaDie.png';
import '../styles/dice.css';

export default function AlphabetDie({ letter }) {
    return (
        <div className='alpha-die'>
            <img
                src={dieImg}
                alt={'Icosahedron die with letter of game in center'}
                className={'die-img'}
            />
            <strong className='die-letter'>{letter}</strong>
        </div>
    );
}
