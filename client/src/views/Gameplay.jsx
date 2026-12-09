import { useState } from 'react'
import { socket } from '../Socket';
import Header from '../components/Header';
import '../styles/gameplay.css';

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
		<button type='button' onClick={submitAnswers}> Submit </button>
		</main>
	);
}
