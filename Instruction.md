# MIE286 Course Project
This file contains the instructions necessary to produce the term project for MIE286.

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
1. Welcome Text
- Include the following text on home screen: "Welcome to our MIE286 game! Your theme: [theme]"
- Set the background of Home Screen to black

2. A Theme Toggle Button
Function
- There are two themes for the whack-a-mole game: the United States theme and the duck theme
- By toggling the button, the game should activate different assets to proceed the game (USA is in Assets1 folder, duck is in Assets2 folder)
- It should also notify the user that the game is switched which of the specific scene in text

Logic
- Change the theme in the welcome text to the corresponding text
- Activate different assets and background music

3. An On-beat-off-beat Toggle Button
The moles and the bombs will show up on or off beat based on the track. In Assets section, there two lists given for each theme. The first list contains the timestamps that moles should show up with respect to the music, and the second list contains the timestamps for the bombs.

Logic
- if the button is set to on-beat, use the correct timestamps for their respective themes 
- if the button is set to off-beat, swap the timestamps for the two themes

3. Rule Button
Navigate player to "Rule Screen"

4. Start Button
Begins the game with the specific theme and moles/bomb generating timestamps based on the theme toggle button input and the on-beat-off-beat toggle button input.

5. Test Audio Button
- Plays the audio of the following directory: Assets2/Sounds/success.mp3
- Prints a small text under the button => "Can you hear it?"

### Rule Screen
Two main features
1. Displays the rules for each theme. Here is the if-else loop in python syntax:
- if theme == USA:
    rules = """# Rules 1. Aim to smack Trump for points (+3 each) \n 2. Don't trigger the nuclear bombs (-5 each) \n 3. Aim for the center of the intended targets \n 4. Keep the audio or headphones on \n 5. Enjoy!
"""
- else if theme == duck:
    rules = """#  Rules \n 1. Aim to pat the yellow ducks (+3 each) 2. Don't pat the red ducks (-5 each) \n 3. Aim for the center of the intended targets \n 4. Keep the audio or headphones on \n 5. Enjoy!
"""
Display(rules)

2. Return home button
This button takes player back to the home page

### Game
Refer to the "Game Logic After Start Button Section"

### Ranking Screen
- Access from the backend to retrieve the scores of all players engaged in the game.
- Rank the players based on the points that earned
- Show the top five runs if this specific run was in top five
- If the specific run this time was not in top five, mark "..." on the next row and show the ranking for the specific run this time
- A "Back to Home Screen Button" and reset all the settings

## Game Logic After Start Button
### Game Flow
I will use "Assets" to represent the chosen folder for assets acquisition
1. Set and resize the background to 
2. Starts with a three seconds countdown
3. Play the music Assets/"Background Music.mp3"
4. Generate_moles() and Generate_bombs() # more details on the requirements of these functions later
5. 
6. 
 When the .mp3 file ends playing, it should move to the ranking page

### Moles and Bombs Logic
#### Generate_moles()

#### Generate_bombs

#### Mole Generating time
In python syntax
class usa:
    self.moles = [3.1, 5.7, 7.1, 8.4, 8.8, 9.3, 12.8, 13.2, 14.3, 19.8, 21.3, 21.6, 22.0, 29.7, 30,0, 30.4, 31.3, 31.8, 32.4, 33.2, 37.0, 44.7, 45.0, 45.9, 49.7, 51.9, 52.7, 53.5, 55.0, 55.7, 56.4, 58.2, 58.5, 58.8, 59.3, 63, 63.5, 63.8, 65.6, 66.5, 69.3, 69.3, 69.6, 69.6, 70.2, 71.8, 72.2, 73.4, 73.4, 76.5]
    self.bombs = [13.6, 16.3, 19.2, 25.4, 25.7, 26.2, 40.7, 41.1, 51.0, 51.9, 52.7, 54.3, 54.6, 57.3, 59.7, 60.5, 65.2, 66.1, 70.2, 71.8, 72.2]
    
    self.moles = [0.5, 1.25, 2, 4.5, 5.25, 6, 6.75, 8.5, 9.25, 10, 12.5, 13.25, 14, 14.75, 16.5, 17.25, 18, 20.5, 21.25, 22, 24.5, 25.25, 26, 30, 32.5, 33.25, 34, 36.5, 37.25, 38, 38.75, 40.5, 41.25, 42, 44.5, 45.25, 46, 47.25, 48.5, 49.25, 50, 52.5, 53.25, 54, 56.5, 57.25, 58, 62]
    self.bombs = []

#### Mole and Bombs GameObjects
Mole Properties:
1. Last for 1 sec if not clicked
2. 

Bomb Properties:
1. Last for 1 sec if not clicked
2. 
3. 

class duck:
    self.moles = [] # Currently unavailable
    self.bombs = [] # Currently unavailable

## Data Acquisition
These are the data that I want to collect from the game, in the order of importance:
1. A list of all the moles players whacked correctly and missed
2. A list of all the bombs players activated and dodged
3. A score calculated for each run (+3 for every mole whacked, +0 for every mole missed; -5 for every bombs triggered, -0 for every bombs dodged)
4. An ordered list of all the scores ranked based on performance. The runs should be distinguishable from the backend.
5. A list of the coordinate system for the centers for the moles and bombs
6. A list of the positions that the players tapped on the screen
7. A list of the distance difference between where players tapped from the center of moles/bombs


## Assets Manipulation/Acquisition
### USA Theme - Assets1 folder

### Duck Theme - Assets2 folder


