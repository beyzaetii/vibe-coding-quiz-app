# Vibe Coding Experience: Quiz App Development

## Tool Selection Justification

For this project, I chose to use Cursor as my vibe coding tool. I've heard a lot about AI-powered coding assistants lately, and Cursor seemed like a good fit because it integrates directly into the editor and can help with both code generation and understanding. Since this was a simple HTML, CSS, and JavaScript project, I thought it would be a good opportunity to see how well these tools work for web development.

The main reason I went with Cursor instead of just coding everything myself was to experience the "vibe coding" approach - where you describe what you want and the AI helps you build it. I wanted to see if it could actually speed up development or if it would just create more problems. Plus, I figured learning to work with AI tools is probably going to be useful in the future anyway.

## Development Process

The development process started pretty straightforward. I began by asking Cursor to create a basic quiz app structure with HTML, CSS, and JavaScript files. It generated a working quiz with multiple choice questions, a next button, and score tracking. The initial code was actually pretty clean and functional, which was nice.

As I worked through the project, I kept asking for modifications - adding a name input screen at the beginning, changing the questions to Turkish, updating colors, and adding score-based messages. Each time, Cursor would modify the code, and I'd test it to see if it worked. Sometimes the changes were exactly what I wanted, other times I had to clarify what I meant or make small adjustments.

The workflow felt a bit different from traditional coding. Instead of writing everything from scratch, I was more like a director telling the AI what features to add or change. It was faster in some ways, but I also had to be careful to understand what the code was doing so I could fix issues when they came up.

## Challenges and Solutions

One of the main challenges I faced was when the quiz started automatically progressing through questions without waiting for user input. The AI had set up a setTimeout function that was moving to the next question automatically, but it wasn't properly checking if the user had actually selected an answer. This was frustrating because the quiz would just skip through all the questions on its own.

I had to manually fix this by adding proper state management - tracking whether an answer was being processed, clearing timeouts when needed, and making sure the next button was properly disabled until a selection was made. It took me a while to debug this, but it was a good learning experience about how JavaScript timing works and why you need to be careful with async operations.

Another issue was that sometimes the AI would generate code that worked, but wasn't quite what I had in mind. For example, when I asked to change the background color, it changed the wrong element's color. I had to be more specific about which part of the UI I wanted to modify. This taught me that being clear and specific in my requests is really important when working with AI tools.

There were also some small CSS issues where colors didn't match well or elements weren't aligned properly. I ended up tweaking these manually in the CSS file because it was faster than trying to explain exactly what I wanted the AI to fix.

## Reflection

Overall, using Cursor for vibe coding was an interesting experience. It definitely helped me build the project faster than if I had written everything from scratch. The AI was good at generating boilerplate code and making structural changes. However, it wasn't perfect - I still needed to understand the code well enough to debug issues and make manual adjustments.

I think the biggest takeaway is that AI coding tools are powerful assistants, but they're not replacements for understanding how code works. You still need to know JavaScript, CSS, and HTML to fix bugs and make sure everything works correctly. The tool made me more productive, but I had to stay engaged and review everything it generated.

For future projects, I'd probably use vibe coding again, especially for getting started quickly or making repetitive changes. But I'd also make sure to test thoroughly and be ready to manually fix things when they don't work as expected. It's a useful tool, but like any tool, you need to know how to use it properly and when to take control yourself.
