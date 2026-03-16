# MIE286 Course Project
This file contains the instruction necessary to produce the term project for MIE286.

## Goal
The goal is to design a game that allows the participant to experience tradeoffs between speed and accuracy under the effect of music. More specifically, we want to design a whack-a-mole style game with targets appearing at the beats of the background music. The game will allow us to study whether musical beats directly correlate with the reaction speed of individuals.

## Overall software structure goals
The games are designed to be played on phone as a mobile webapp. 
The results of the games should be remotely stored on a backend.
The data could be stored in a server or device, I am happy to discuss the tradeoffs and alternatives to the exact implementations.

## Overall Game Logic
The players will aim to whack the moles and avoid the bombs, both of which could show up on or off beat with respect to the background music.

## Game components
### Home Screen
When the webapp is accessed, it should show the home screen. Here are some necessary features for the home screen.
1. A Theme Toggle Button
Function
- There are two themes for the whack-a-mole game: the United States theme and the duck theme
- By toggling the button, the game should activate different assets to proceed the game. 
- It should also notify the user that the game is switched which of the specific scene.

Logic
- 
- 
- 

2. An On-beat-off-beat Toggle Button
The moles and the bombs will show up on or off beat based on the track. There are two tracks, one for each theme.


3. Rule Button
Navigate player to "Rule Screen"

4. Start Button
Begins the game with the specific theme and music track.

5. Test Audio Button
Plays the audio of the following directory:
Assets2/Sounds/success.mp3

### Rule Screen
Two main features
1. Displays the rules for each theme. Here is the if-else loop in python syntax:
- if theme == USA:
    rules = """# Rules 1. Aim to smack Trump for points (+10 each) \n 2. Don't trigger the nuclear bombs (-5 each) \n 3. Aim for the center of the intended targets \n 4. Keep the audio or headphones on \n 5. Enjoy!
"""
- else if theme == duck:
    rules = """#  Rules \n 1. Aim to pat the yellow ducks (+10 each) 2. Don't pat the red ducks (-5 each) \n 3. Aim for the center of the intended targets \n 4. Keep the audio or headphones on \n 5. Enjoy!
"""
Display(rules)

2. Return home button
This button takes player back to the home page


### 


## Assets1 vs Assets2


### Mole Generating time
In python syntax
class usa:
    self.moles = [3.1, 5.7, 7.1, 8.4, 8.8, 9.3, 12.8, 13.2, 14.3, 19.8, 21.3, 21.6, 22.0, 29.7, 30,0, 30.4, 31.3, 31.8, 32.4, 33.2, 37.0, 44.7, 45.0, 45.9, 49.7, 51.9, 52.7, 53.5, 55.0, 55.7, 56.4, 58.2, 58.5, 58.8, 59.3, 63, 63.5, 63.8, 65.6, 66.5, 69.3, 69.3, 69.6, 69.6, 70.2, 71.8, 72.2, 73.4, 73.4, 76.5]
    self.bombs = [13.6, 16.3, 19.2, 25.4, 25.7, 26.2, 40.7, 41.1, 51.0, 51.9, 52.7, 54.3, 54.6, 57.3, 59.7, 60.5, 65.2, 66.1, 70.2, 71.8, 72.2]

class duck:
    self.moles = [] # Currently unavailable
    self.bombs = [] # Currently unavailable

