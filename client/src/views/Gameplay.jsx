import { useState } from 'react'
import { socket } from '../Socket';
import Header from '../components/Header';
import '../styles/gameplay.css';
import Timer from '../components/timer';

export default function Gameplay({ room }) {
	const [answers, setAnswers] = useState({});

	const changeAnswer = (index, answer) => {
		setAnswers({ ...answers, [index]: answer });
	};

	const submitAnswers = () => {
		socket.emit('submit_answers', { 
			roomCode: room.code, 
			answers: answers
		});
	};

	return (
		<main>
			<div className='gameplay-container'>
			<Header />
			<h2>The letter is <strong>{room.letter}</strong></h2>

            <div className="game-timer">
                <h3>TIME REMAINING</h3>
            	<Timer seconds={180} onTimeUp={submitAnswers} />
            </div>
				
			{room.categories.map((category, index) => (
				<div className='category-row' key={index}>
					<h2>{category.item}</h2>
					<input
						type='text'
						value={answers[index] || ''}
						onChange={(e) => 
							changeAnswer(index, e.target.value)
						}
						placeholder=' . . . '
					/>
				</div>
			))}
			</div>
		<div className='submit-answers-btn'>
			<button type='button' onClick={submitAnswers}> Submit </button>
		</div>
		</main>
	);
}
