import {useState} from 'react'
import {languages} from "./languages.js";
import Confetti from 'react-confetti'
import clsx from 'clsx';
import './App.css'
import {getFarewellText, getRandomWord} from "./utils.js";

function App() {
    const [currentWord, setCurrentWord] = useState(() => getRandomWord());
    const [guessedLetters, setGuessedLetters] = useState([]);

    const wrongGuessCount = guessedLetters
        .filter(letter => !currentWord.includes(letter))
        .length;

    const alphabet = "abcdefghijklmnopqrstuvwxyz"

    const gameWon =
        [...currentWord].every(letter => guessedLetters.includes(letter))

    const gameLost = wrongGuessCount >= languages.length - 1;

    const gameOver = gameWon || gameLost

    const lastGuessedLetter = guessedLetters[guessedLetters.length - 1]
    const isLastGuessIncorrect = lastGuessedLetter && !currentWord.includes(lastGuessedLetter)

    const languageChipElements = languages.map((language, index) => {

        const languageChipStyles = {
            color: language.color,
            backgroundColor: language.backgroundColor
        }

        return <span
            className={clsx('chip', {
                'lost': index < wrongGuessCount
            })}
            key={language.name}
            style={languageChipStyles}
        >{language.name}</span>
    })

    const currentWordCharacters = [...currentWord].map((char, index) => {
        const guessedCorrectLetter = [...guessedLetters].includes(char);

        if (gameLost && !guessedCorrectLetter) {
            return <span
                key={index}
                style={{backgroundColor: "#BA2A2A"}}>{char.toUpperCase()}
        </span>
        }

        return <span
            key={index}>{guessedCorrectLetter ? char.toUpperCase() : ""}
        </span>
    })

    const alphabetButtons = [...alphabet].map((char) => {

        const isCorrect = [...guessedLetters].includes(char)
            && [...currentWord].includes(char)

        const isIncorrect = ![...currentWord].includes(char)
            && [...guessedLetters].includes(char);

        return <button
            key={char}
            onClick={() => addGuessedLetter(char)}
            className={clsx('button', {
                'correct': isCorrect,
                'incorrect': isIncorrect,
                'disabled': gameOver || gameWon
            })}
        >{char.toUpperCase()}</button>
    })

    function addGuessedLetter(char) {
        setGuessedLetters(prevState =>
            prevState.includes(char)
                ? prevState
                : [...prevState, char]);
    }

    function startNewGame() {
        setCurrentWord(getRandomWord())
        setGuessedLetters([])
    }

    return (
        <>
            {gameWon && <Confetti recycle={true}
                                  numberOfPieces={1000}/>}
            <main className="main-container">
                <header>
                    <h1 className="title">Assembly: Endgame</h1>
                    <p className="sub-title">Guess the word in under 8 attempts to keep the programming world
                        safe from assembly!</p>
                </header>

                <section
                    className={clsx('game-status', {
                        'game-won': gameWon,
                        'game-over': gameLost,
                        'farewell': !gameOver && isLastGuessIncorrect,
                    })}>

                    {isLastGuessIncorrect &&
                        <>
                            <p className="farewell-message">
                                {getFarewellText(languages[wrongGuessCount - 1].name)}
                            </p>
                        </>
                    }

                    {gameWon &&
                        <>
                            <h2>You win!</h2>
                            <p>Well done! 🎉</p>
                        </>
                    }

                    {gameLost &&
                        <>
                            <h2>Game over!</h2>
                            <p>You lose! Better start learning Assembly 😭</p>
                        </>
                    }
                </section>

                <section className="language-chips">
                    {languageChipElements}
                </section>

                <section className="character-box">
                    {currentWordCharacters}
                </section>

                <section className="keyboard">
                    {alphabetButtons}
                </section>


                {gameOver &&
                    <button
                        className="new-game"
                        onClick={startNewGame}
                    >New Game</button>}
            </main>
        </>
    )
}

export default App
