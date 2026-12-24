// Term | explanation | visual specification | extra search terms
const source = `
#Game feel
Coyote time|You can still jump for a split second after running off a ledge.|@late
Jump buffering|Press jump just before landing and the game remembers it. You jump the instant your feet touch down.|@early
Input buffering|The game briefly stores a command you can’t use yet. A dash you tap mid-roll starts as soon as the roll ends.|pad Tap dash,clock Finish roll,shoe Dash
Responsive controls|Sample input before updating movement and show the result promptly. A heavy character can lean into a turn on the first frame of steering while taking longer to change direction.|pad Steer,cat Lean,shoe Turn
Hitstop|The action freezes for a few frames at the moment of contact, making the impact feel heavier.|@stop
Impact frame|A single, striking image at the instant of contact makes a hit stand out. Think of a white flash or a bold silhouette.|@flash
Screen shake|A jolt moves the camera. A “trauma” value can build with each impact and fade back to zero as the view settles.|~shake Camera movement|trauma
Camera lead|The camera shows more of the world in the direction you’re moving, giving you time to spot the next obstacle.|@lead|look-ahead
Camera damping|The camera eases toward the player’s new position, smoothing out sudden changes in movement.|~damp Camera position|smoothing
Acceleration curves|A curve controls how quickly you gain speed. A gentle start can make a heavy vehicle feel like it takes effort to move.|~accel Speed
Deceleration curves|A curve controls how fast you slow down after releasing the stick. Ice lets you slide, while grass brings you to a quick stop.|~brake Speed|friction curves
Air control|You can steer during a jump. More air control makes it easier to correct where you’ll land.|@steer
Variable jump height|Tap for a short hop. Hold the button longer to jump higher.|@height
Apex hang|The game briefly reduces gravity near the top of a jump, giving you more time to aim your landing.|@hang|gravity modulation
Fast fall|Press down in midair to drop faster and get back to the ground sooner.|@fall
Corner correction|If your head barely clips a corner on the way up, the game nudges you sideways so you clear it.|@corner
Ledge forgiveness|A small margin around a ledge lets you grab it even when your hands fall a little short.|@ledge
Step offset|The character automatically steps over obstacles below a set height, so you can walk up stairs without jumping.|@step|step-up
Slope handling|The movement rules decide which hills you can climb, how you follow the ground and when you slide.|@slope
Animation cancelling|Starting a new action cuts the current animation short. A dodge can interrupt the end of a swing.|cat Swing,pad Interrupt,shoe Dodge
Animation principles|Anticipation prepares a move. Overshoot carries it past the target, and follow-through lets parts like a scarf keep moving after you stop.|@pose|anticipation follow-through overshoot
Squash and stretch|A bouncing ball flattens on impact and stretches as it springs up. Keeping its volume steady makes it feel elastic.|@squash
Easing curves|Easing changes the pace of a transition. A menu can slide in quickly and slow down as it reaches its final position.|~ease Distance
Root motion|Movement in the animation itself drives the character through the world, so each stride moves the body as far as the feet expect.|@stride
Motion matching|The game searches recorded movements for a pose and path that fit what your character is doing and where you want to go.|cat Current pose,search Find a match,shoe Next stride
Inverse kinematics|Choose where a foot should land and the solver bends the knee and hip to reach it. This keeps feet planted on uneven ground.|@ik|IK foot planting
Procedural animation|Code generates motion as you play. A character can turn its head to follow a passing butterfly.|eye Spot motion,gear Calculate turn,cat Look up
Ragdoll physics|Physics moves the joints of a limp body. An active ragdoll also applies forces to hold a pose or recover its balance.|@rag|active ragdoll
Physical animation|A joint motor pulls a simulated arm toward its animated pose. A collision can push it aside. Stiffness controls the pull back and damping limits how much the arm wobbles.|box Impact,gear Joint drive,cat Settle toward pose
Secondary motion|A running character’s backpack bobs a beat behind each stride. This extra movement reacts to the main action throughout the run. Tighter straps reduce its swing.|shoe Stride,clock Slight lag,bag Bag bobs
Juice|Small flourishes make an action feel satisfying. A coin bursts into sparkles and the score pops up when you collect it.|@juice
Feedback layering|One event triggers several cues at once. A landing can kick up dust, make a thud and vibrate the controller.|=cloud Dust,speaker Thud,pad Rumble|sound visual haptic
Haptics|The controller vibrates to convey touch. A soft pulse can mimic footsteps and a stronger rumble can signal a crash.|~rumble Vibration|rumble
Adaptive triggers|A controller changes how hard a trigger is to press. You can feel the resistance build as you pull a fishing line tight.|~pull Trigger resistance
Aim assist|The game slows or gently steers your aim near a target, making small corrections easier with a stick.|@aim|magnetism
Input dead zones|The game ignores tiny stick movements near the center to prevent drift. A response curve maps the remaining movement to output.|~dead Output|response curves
Turn sensitivity|A curve sets how fast the camera turns at each stick position. Small tilts can give fine control and a full tilt a quick turn.|~turn Turn rate|turn rate sensitivity curves
Telegraphing|A clear cue shows what’s about to happen. A glowing patch of floor warns you where a rock will land.|@warn|readability
Weight and heft|Slow starts and heavy landings make an object feel massive, even if it takes the same button press to move it.|=leaf Drifts down,box Lands hard|weight heft
Momentum preservation|Speed carries from one move into the next. Sprinting before a jump lets you clear a wider gap.|@momentum
#Fun and motivation
Core loop|The actions you repeat most often form a cycle. Explore for treasure, spend it on gear, then explore farther.|+map Explore,chest Collect,bag Upgrade
Meta loop|Progress across sessions changes the next round. Each run earns coins you can spend on permanent upgrades.|+flag Finish run,coin Bank coins,shoe Faster start
Flow|You lose track of time because the challenge stretches your skills while staying within reach.|~flow Challenge
Emergence|Simple rules combine in ways the designer never scripted. A floating crate becomes a bridge across a flooded room.|box Loose crate,drop Rising water,cat A way across
Systemic design|Shared rules let different parts of the game interact. Rain puts out any exposed fire, whether it’s a campfire or a torch.|cloud Rain,drop Wet wood,box Fire goes out
Affordance|An object’s design lets you do something. A low, flat crate gives you a place to stand.|@box
Signifiers|A visible cue suggests how to use something. A strip of bright paint tells you which ledge you can climb.|@paint
Discoverability|A hint helps you find something hidden. A glint behind a tree invites you to investigate.|@secret|secrets
Variable reward|The payoff changes from one attempt to the next. A chest might hold a coin or a rare gem.|=chest Same chest,coin Common,gem Rare
Intrinsic vs. extrinsic motivation|Solving a puzzle for the pleasure of it is intrinsic motivation. Solving it to win a trophy is extrinsic.|=heart Enjoy the puzzle,cup Earn a prize
Mastery curve|The curve shows how skill grows with practice. Learning a basic jump can take minutes, while perfect timing takes much longer.|~master Skill
Difficulty curve|The challenge changes as you progress. Easier stretches between hard encounters give you time to recover.|~difficulty Challenge|pacing
Rubber-banding in races|The game helps trailing racers catch up or slows the leaders to keep the race close.|@race|difficulty rubber-banding
Risk vs. reward|A bigger payoff can tempt you to take a bigger chance. Do you keep one coin or risk the jump for a gem?|@risk
Meaningful choice|A decision matters when the options have different consequences. Spend your last coin on health now or speed for the next race.|=heart Recover now,shoe Move faster
Player agency|Your actions shape what happens. Repairing a bridge opens a route that stays available to the whole village.|box Supply timber,map Open route,home Village linked
Player expression|The game gives you ways to show your personality, such as choosing an outfit or decorating your home.|@style
Sandbox|You choose your own goals and experiment with the tools around you. The same blocks can become a house or a castle.|=box Building blocks,home Cottage,tower Castle|toybox
Environmental storytelling|The setting tells you what happened. An abandoned backpack beside a dying fire suggests someone left in a hurry.|@story
Ambient life|Small background activities make the world feel inhabited. Birds cross the sky even when you stand still.|@birds
Point of interest density|How closely you space landmarks and activities determines how often players find something new while exploring.|@density|points of interest density
Navigation landmarks|A distinctive object on the horizon gives you a destination and helps you stay oriented. Designers sometimes call it a “weenie.”|%landmark|weenies navigation magnets
Golden path|The main route takes you through the essential parts of the game. Side quests and secrets branch off it.|@path
Breadcrumbing|A sequence of small clues guides you forward. A trail of coins can teach you where to jump.|@coins
Onboarding|The first few minutes introduce the controls and goals a new player needs to get started.|pad Learn to move,coin Collect a coin,flag Reach the goal|first-time user experience FTUE
Teach by doing|Give the player a safe chance to try a skill. A low obstacle teaches jumping before the first dangerous gap.|@teach
Diegetic UI|Information appears inside the game world. A gauge on a backpack can show how much air the character has left.|@gauge
Social presence|Signs of other players make a shared world feel alive. Even a faint replay of someone else’s run can keep you company.|@ghost
Collections and completionism|A visible gap in a collection gives you a reason to look for the last missing item.|@collection
Daily rhythms|Characters follow routines tied to the time of day. A shop opens at sunrise and closes when the lanterns come on.|=sun Open at dawn,lamp Closed at dusk|day-night routines
Photo mode|Pause the action and adjust the camera, framing or light to capture a shot.|%photo
Replayability|A game gives you reasons to return when another run offers a new route, strategy or outcome.|=tree Forest route,mountain Summit route,tower Castle route
#Responsiveness
Perceived latency|How long a response feels can differ from the actual wait. A button that lights up the moment you tap makes a slow save feel faster.|pad Tap,star Instant glow,folder Save finishes
Optimistic UI|The interface shows the expected result immediately. If the server rejects the change, the interface rolls it back.|coin Buy item,bag Show in bag,server Confirm later
Graceful degradation|When resources run low, the game drops expensive extras to keep the essentials working. A busy scene might lose distant shadows.|=tower Full detail,home Simpler view
Progressive enhancement|Start with features everyone can use, then add extras where the device supports them. A basic map might gain a live 3D view.|map Basic map,gear Check support,mountain 3D terrain
Skeleton screens|Placeholders show the shape of incoming content, so you can see where things will appear before they load.|@skeleton|placeholders
Instant feedback|The game acknowledges an input right away. A click sound tells you the button press registered.|pad Press,speaker Click
Debounce vs. throttle|Debounce waits for a pause before acting. Throttle limits how often an action can run while input continues.|@debounce
Prefetching|Load something before the player asks for it. Approaching a door gives the game time to fetch the next room.|shoe Approach,folder Load room,home Enter instantly
Loading masks|A corridor, elevator ride or fade occupies your attention while the next area loads in the background.|tower Enter lift,clock Ride up,mountain New area|loading masking
#Interface
Progressive disclosure|Show common options first. Reveal advanced settings when someone asks for them.|@options
Information scent|A link or label hints at what’s behind it. “Audio” gives you a clear clue about where to change the volume.|sign Settings,note Audio,speaker Volume
Visual hierarchy|Size, contrast and placement guide the eye. A large score catches your attention before the smaller details below it.|@score
Gestalt principles|Your brain groups visual elements into patterns. Icons close together look like a set even without a border.|@group
Fitts’s law|A nearby, large target is generally faster to point at than a small, distant one.|@fitts
Hick’s law|Choosing between more equally likely options generally takes longer. Grouping related commands can simplify the first decision.|@hick
Recognition over recall|Seeing an item in a menu is often easier than remembering the exact command to use it.|=bag Pick a potion,pad Recall a combo
Consistency and standards|Familiar controls let players reuse what they already know. The same button should go back in every menu.|=map B  Back,bag B  Back,gear B  Back
Mental model|Players form an idea of how the game works. After one gold key opens a gold lock, they expect that rule to hold elsewhere.|key Gold key,lock Gold lock,chest Treasure
Wayfinding|Landmarks, signs and paths help you figure out where you are and how to reach your destination.|@way
Minimap and compass|A minimap shows the layout nearby. A compass shows which direction you’re facing or where to turn.|@mini
Waypoints|A marker highlights a chosen location so you can keep moving toward it even when it’s out of sight.|%waypoint|markers
Contextual prompts|A hint appears when the action makes sense. Walk up to a chest and the game offers to open it.|@prompt
Focus states|A highlight shows which control will respond when you press confirm. Moving the stick shifts focus to another option.|@focus|controller navigation
Legibility at a distance|Text needs enough size and contrast to read from the couch. Thin lettering can disappear against a busy scene.|@type|readable text at distance
Safe area|Some displays crop the outer edges of the picture. Keep important text and controls inside a safe margin.|%safe|overscan
Accessibility|Options such as remapping, subtitles, symbols alongside color and reduced motion let more people play comfortably.|=pad Remap buttons,speaker Captions,eye Reduce motion|colour-blind modes motion comfort
Localization|Adapt language, layout and cultural details to a region. A short menu label may need more room after translation.|@locale
#Multiplayer and latency
Client-side prediction|Your device applies your input before the server replies, so movement feels immediate.|pad Press right,cat Move now,server Confirm later
Server reconciliation|When the server replies, start from its confirmed position and replay any inputs it hasn’t processed yet.|server Confirm step 3,pad Replay 4 and 5,cat Correct position
Network rubber-banding|When your predicted position differs from the server’s, the correction can snap you backward.|@snap|rubber-banding network
Entity interpolation|Show other players slightly in the past so you can draw smooth movement between two known positions.|@interpolate
Extrapolation|Use an object’s last known speed and direction to guess where it goes next. A sudden turn can make that guess wrong.|@extrapolate|dead reckoning
Lag compensation|The server can rewind positions to the moment a player saw an event, then check whether their action connected.|clock Input time,server Rewind scene,eye Check contact|rewind
Rollback netcode|Predict remote inputs to keep playing. If a late input differs, go back to that frame and simulate forward again.|pad Predict input,clock Rewind,gear Replay frames
Authoritative server|The server decides which actions count. If two players grab the same coin, it settles who gets it.|coin Two claims,server One decision,bag One owner
Tick rate|The number of simulation updates per second. At 20 ticks per second, the server advances the world every 50 milliseconds.|@ticks
Snapshot compression|A snapshot describes the current world. Delta encoding saves bandwidth by sending only what changed since a shared baseline.|map Full world,search Find changes,mail Changes only|delta encoding
Interest management|Each player receives updates for the objects that matter to them. A distant town can wait until they get closer.|@relevant|relevancy
Jitter buffer|Hold incoming updates briefly so uneven arrival times become a steady stream. Smoother playback costs a little extra delay.|@jitter
Clock synchronization|Devices estimate how far their clocks differ so they can agree on when game events happened.|=pc 10 ms ahead,server Reference,clock Adjust by 10 ms
Input-to-photon latency|The total time between pressing a control and seeing the corresponding pixels change on the display.|pad Button press,gear Render frame,pc Pixels change
Bandwidth budget|A connection can carry only so much data each second. The game divides that allowance among updates, voice and other traffic.|@band
Cheat resistance|The game checks player requests against shared rules. For example, the server can reject a trade if the player lacks the coins.|mail Trade request,server Check balance,lock Reject trade
#Systems correctness
Liveness|A guarantee that a desired event eventually happens. For example, everyone who joins a queue gets a turn.|clock In queue,pad Your turn
Deadlock freedom|The system can’t get stuck with tasks waiting on each other forever. Individual tasks can still wait while others make progress.|lock Release resource,gear Next task runs
Livelock|Tasks keep reacting to each other without getting anywhere, like two people repeatedly stepping the same way to let each other pass.|+cat Step left,cat Step right
Starvation|One task waits indefinitely because other tasks keep getting the resource it needs.|=clock Still waiting,gear Runs again,gear Runs again
Race conditions|The result depends on timing. Two players read the same chest as full before either marks it empty, so both take the prize.|chest One prize,clock Both read full,coin Double payout
Linearizability|Each operation appears to happen at one instant between start and finish. A later read must see a completed write or something newer.|@linear
Serializability|Overlapping transactions have the same effect as running them one at a time in some order.|@serial
Eventual consistency|If updates stop and changes can spread, all copies of the data eventually agree.|@replica
Idempotency|Repeating the same request has the same effect as doing it once. Retrying a reward claim gives you only one prize.|mail Claim twice,server Same claim ID,cup One prize
Atomicity|A transaction either completes in full or leaves everything unchanged. A trade can’t take your coins without also giving you the item.|=coin Pay 5 coins,bag Receive item|all or nothing
Determinism|Start from the same state and supply the same inputs. A deterministic game produces the same result every time.|@determinism
Fixed timestep|Physics advances by equal slices of simulated time, even when the display draws frames at uneven intervals.|@fixed
Floating-point determinism|Tiny rounding differences can grow over time. Matching the order and precision of calculations helps machines reproduce the same simulation.|~drift Position difference
Origin rebasing|In a large world, moving the coordinate origin near the player keeps local numbers small enough for precise movement.|@origin|large-world coordinates
Invariants|A rule that must stay true whenever the system reaches a valid state. After every trade, the total number of coins must still match.|@total
Vacuously true|“Every chest is empty” is true in a room with no chests. There’s no chest that could disprove the claim.|@empty
Fuzzing|Feed a program many unusual or malformed inputs to find cases that make it fail.|mail Odd inputs,gear Run parser,search Find a crash
Property-based testing|State a rule and test it with many generated examples. Saving and reloading any inventory should preserve every item.|bag Random items,folder Save and load,search Same items?
Snapshot tests|Compare the current output with a trusted example, often called a golden file. Any difference calls for review.|=folder Golden file,pc New output,search Compare|golden tests
Regression gates|Automated checks stop a change from moving forward if it breaks existing behavior or exceeds a performance limit.|folder New build,gear Failed test,lock Release blocked
#Performance
Frame budget|At 60 frames per second, each frame has about 16.7 milliseconds to finish. Taking longer can make the game miss a refresh.|!budget
Frame pacing|Even gaps between displayed frames make motion feel smooth. Two runs can average the same frame rate and feel very different.|@pacing
Percentile frame times|The p99 frame time is the cutoff for the slowest 1% of frames. A 1% low summarizes slow performance in frames per second.|!p99|1% lows
Hitches and stutter|A single slow frame makes the picture pause briefly. Repeated delays make motion look uneven.|!hitch
CPU-bound vs. GPU-bound|Whichever processor takes longer limits the frame rate. The CPU prepares work and the GPU draws the image.|!bound
Bandwidth vs. fill rate|Bandwidth limits how fast data moves through memory. Fill rate limits how fast the GPU can write pixels.|=server Move data,pc Write pixels|bandwidth-bound fill-rate-bound
Draw calls|A draw call asks the graphics processor to draw a set of shapes. Sending many tiny requests can take more time than drawing them.|gear One command,tree Draw a tree
State changes|Switching textures, shaders or other drawing settings takes work. Drawing similar objects together can reduce those switches.|@state
Instancing and batching|Instancing draws many copies of one mesh. Batching groups compatible objects so the engine can draw them with fewer commands.|@batch
GPU-driven rendering|The graphics processor decides which objects to draw and prepares the commands, reducing work for the CPU.|pc GPU checks scene,eye Visible objects,tree Draw
Indirect draws|The GPU reads draw counts and offsets from a memory buffer, so it can use results another GPU task just produced.|gear Count objects,folder Store count,pc Draw from buffer
Level of detail|Distant objects use simpler models because you can’t see their smallest features.|@lod|LOD
Mesh simplification|Collapse an edge by merging its endpoints. Favor changes that barely alter the shape, removing triangles from flat walls before touching a tower’s distinctive outline.|mountain Dense mesh,gear Reduce triangles,mountain Coarser mesh
Hierarchical LOD|At a distance, a single simplified model can stand in for a whole group of objects, such as a city block.|@hlod|HLOD hierarchical level of detail
Impostors|A flat image stands in for a distant 3D object. A forest can look full even when most trees are pictures.|@impostor
Billboards|A billboard turns a flat image toward the camera. A smoke puff can face you from any angle, while a tree may turn only around its trunk to stay upright.|camera View direction,gear Turn plane,tree Tree image
Culling|Skip objects outside the camera’s view, hidden behind others, too far away or too small to matter.|@cull|frustum occlusion distance small-object
Hierarchical Z-buffer|A pyramid of depth images lets the GPU check a large region at once to see if a nearer surface hides an object.|@hzb|HZB
Streaming|Load nearby parts of the world as you travel and release distant ones to keep memory use under control.|@stream
Texture streaming|Keep a coarse mip level ready. As a sign fills more of the screen, load finer levels so the lettering clears up. Evict unneeded detail when memory gets tight.|sign Coarse mip,folder Load finer mip,eye Read the sign
Asset compression|Encode textures and meshes in fewer bytes. Smaller assets take less space and can travel faster from storage to memory.|mountain Source mesh,gear Compress,folder Smaller file|texture mesh
Shader precompilation|Prepare GPU programs and cache pipeline settings ahead of time so a new effect won’t interrupt play while it compiles.|gear Compile early,folder Pipeline cache,fire First use|pipeline cache
Shader caching|Store compiled shader code under a key made from its source, options and target. A matching request can reuse the result. Editing an included file can force a fresh build.|search Check key,folder Cache hit,pc Reuse shader
PSO precaching|Prepare likely pipeline state objects before their first draw. Even with shaders cached, a new combination of shaders, blend settings and target formats can stall a frame.|folder Shaders,gear Build pipeline,pc Draw|pipeline state object precaching
Shader permutations|Each combination of optional features can require a different version of the same shader. Two on/off switches can produce four versions.|@perm
Register pressure|Each running thread needs fast local storage. Using more registers per thread can reduce occupancy, the number of groups the GPU can keep active.|@register|occupancy
Async compute|The GPU can overlap computation with drawing when the jobs use different resources and neither needs the other’s result.|!async
Time slicing|Spread a costly task across several frames to avoid one large spike in work. This spreads out the cost, or amortizes it.|!slice|amortization
Job systems|Break work into small jobs and let multiple CPU threads run independent jobs at the same time.|!jobs|multithreading
Data-oriented design|Store values you process together next to each other in memory. A loop updating positions can then use more of each cache load.|@cache|cache locality
Memory pools|Reserve a set of reusable objects ahead of time. A particle effect can borrow and return slots without allocating memory each frame.|@pool|allocation-free frames
Dynamic resolution|Lower the internal pixel count when the GPU gets busy, then upscale the picture to fit the display.|%resolution|upscaling
Variable rate shading|The GPU can share one shading result across several pixels in low-detail areas and keep full detail where it matters.|%vrs|VRS
Profiling|Timers reveal where the frame goes. Measuring individual GPU passes shows which effects cost the most time.|!profile|GPU timers
Overdraw|Overlapping surfaces can shade a pixel repeatedly. Draw opaque objects front to back so early depth tests can skip hidden work. Trim empty borders from particle quads.|@overdraw|overdraw reduction
Thermal throttling|A hot device lowers its clock speed to cool down. A game can run smoothly at first and slow down after several minutes.|~heat Clock speed
Bindless rendering|Let shaders choose resources by index from a large table. Many objects can then use different textures without the CPU rebinding each one before a draw.|map Texture table,gear Material index,pc Sample texture|bindless resources
Render graph|Describe which resources each rendering pass reads and writes. The engine can order dependent work and reuse memory after the last reader finishes.|camera Depth pass,eye Occlusion pass,lamp Lighting pass|frame graph
#Light
Physically based rendering|PBR uses models of how real materials respond to light. The same lighting makes clay look dull and metal look shiny.|*0 Clay,1 Plastic,20 Gold|PBR
Linear color space|In linear values, twice the number means twice the light. Renderers add light in this space before converting it for display.|@linearLight|linear colour space
HDR rendering|High dynamic range keeps bright highlights and dark shadows in the same image before fitting them to a display.|%hdr
Global illumination|Light bounces off surfaces and lights other objects. A red wall can tint a nearby white floor pink.|^gi|GI
Multi-bounce GI|Light reflects more than once, carrying color and brightness deeper into spaces that direct light can’t reach.|^multi
Path tracing|Trace many possible paths from the camera through the scene and average their light contributions to form a picture.|^path
Ray tracing|Follow a line through a 3D scene to find what it hits. Specialized hardware can speed up these intersection tests.|^trace|hardware ray queries
Ray queries|With inline ray tracing, a pixel or compute shader can test a ray and use the result right there. A pixel can check for blockers up to a lamp before adding its light.|gear Surface shader,search Test ray,lamp Light visible?|inline ray tracing
Ray-traced global illumination|A ray from a floor pixel can hit a sunlit red wall behind the camera. RTGI samples light leaving that wall to estimate how much red light bounces onto the floor.|eye Visible floor,search Trace bounce,home Find wall|RT global illumination RTGI
BVH, BLAS and TLAS|A hierarchy of bounding boxes helps rays skip whole groups. A BLAS groups geometry inside a model, and a TLAS groups model instances.|@bvh|bounding volume hierarchy
Radiance and irradiance caches|Save lighting samples for reuse. Radiance records light by direction, while irradiance combines light arriving across a surface’s hemisphere.|^cache
Irradiance volumes|Probes fill a 3D region with lighting samples. As a character moves, each surface blends nearby readings for its facing direction to shade smoothly between probes.|home Probe grid,gear Blend probes,cat Moving object|irradiance volume
Dynamic diffuse GI|A grid of probes regularly samples nearby lighting. Surfaces blend those readings to update soft bounced light as the scene changes.|^ddgi|DDGI probes
Surfels|A surfel stores a tiny patch’s position and facing direction. Surfel GI caches the light leaving those patches so other surfaces can sample it as bounced light.|^surfels|surfel GI
Voxel GI|Divide space into small 3D cells called voxels. Store light in those cells to estimate how it spreads between surfaces.|^voxel
Screen-space GI|Estimate bounced light from the color and depth already visible on screen. Objects outside the view can’t contribute directly to that estimate.|^ssgi|SSGI
ReSTIR|Reuse promising light samples from nearby pixels and earlier frames to estimate direct or indirect lighting with fewer new samples.|^restir|DI GI reservoir resampling
Importance sampling|Spend more samples on directions likely to contribute more light, then account for that preference when averaging.|^importance
Many-light sampling|In a street full of lamps, sample likely contributors more often. Test each chosen lamp for shadows and weight its light by the inverse of its selection probability.|lamp Many lamps,search Select lights,eye Test visibility
Next-event estimation|At a surface hit, explicitly sample a light and check the path to it. This helps find small lights that random bounces often miss.|^next
Russian roulette|Randomly end some light paths. Give the surviving paths more weight so the average stays correct while tracing fewer bounces.|^roulette
Light and reflection probes|Light probes store local illumination for shading. Reflection probes capture the surrounding view for shiny surfaces.|=sun Local light,camera Surroundings
Image-based lighting|Use a panorama to light the scene. A high dynamic range image (HDRI) can keep the sun much brighter than the surrounding sky, producing strong highlights even on a small reflection.|*3 Mirror,4 Brushed metal,20 Gold|IBL HDRI environment lighting
Area lights|A light source with visible size illuminates an object from several angles, creating soft shadow edges.|^area
Light shapes|A point light shines in all directions from one spot. A spotlight limits the beam to a cone. A rect light spreads the source across a panel, one shape an area light can take.|=lamp Point · all sides,eye Spot · cone,sign Rect · panel|point lights spot lights rectangular area lights
Photometric lights|An IES profile records how much light a real fixture emits in each direction, letting a renderer reproduce its beam.|^ies|IES profiles
Tiled and clustered lighting|Group lights by the screen regions they affect. Clusters also split by depth so a surface can skip more irrelevant lights.|^tile|light clustering
Clustered forward and deferred lighting|Each 3D region lists the lights that reach it. A forward renderer reads that list while drawing surfaces. A deferred renderer reads it later to light stored surface data.|=box One light list,gear Forward · at draw,pc Deferred · later|clustered forward deferred lighting
Emissive surfaces|A material can produce its own light. With the right lighting system, a glowing sign also illuminates the wall around it.|*0 Reflected light,21 Emissive
Caustics|Reflection or refraction can concentrate light. To simulate pool caustics, trace rays from the sun through ripples and add their energy where they land on the pool floor.|^caustics|RT caustics ray traced caustics
Sun and sky intensity|As the sun drops, a longer path through air dims and warms its beam. A physical sky model updates the scattered light too, so the brightness and color of shadows change with it.|%sun|physically based sun and sky intensity physical sun sky
Baked GI|Calculate bounced light before play and save it for later. A room can look richly lit on a slow device, but moving a wall can leave its old shadow behind.|sun Simulate,folder Save lighting,home Reuse in game|baked global illumination
Real-time GI|Move a lamp toward a red wall and the floor picks up a pink tint. Updating that bounce during play usually costs more per frame than reading baked lighting.|lamp Move lamp,gear Update bounce,home Wall changes|real time global illumination
Lightmaps|A texture stores baked lighting for positions on a surface. Two identical bricks need separate space in the map if only one sits in shadow.|home Wall,map Lighting texture,home Shaded wall
Lumen-style hybrid GI|First look for a ray hit in the camera image. If the answer is missing or unreliable, trace against a 3D scene to find bounced light from outside the view.|pc Screen trace,search Miss,box Trace in 3D|Lumen global illumination
Skylight occlusion|Estimate how much of the sky a point can see. The deeper you walk into a cave, the less light reaches you through its mouth.|=sun Open field,mountain Cave mouth,box Deep inside|sky light occlusion
Spherical harmonics lighting|Store smooth directional lighting as a few numbers. A probe can then light an upward face blue from the sky and a downward face green from the lawn.|=cloud Cool sky,leaf Green bounce|SH lighting spherical harmonics SH
Directional light|A distant source like the sun sends almost parallel rays across the scene. Its direction sets the shadow angle wherever you stand.|:parallel
LTC area lights|Linearly transformed cosines approximate how a surface reflects light. Transforming the light’s outline makes it cheap to sum the response over a whole polygon.|=lamp Polygon light,gear Transform outline,gem Glossy response|linearly transformed cosines
Light functions, gobos and cookies|A pattern controls how much light leaves a lamp in each direction. A striped mask on a spotlight can cast the look of window blinds across a floor.|:cookie|light functions gobos cookies
Practical lights|A practical is a light source you can see in the scene, like a desk lamp in the shot. Its visible glow tells you where the light comes from.|=lamp Desk lamp,fire Fireplace
Motivated lighting|Give the light a believable source. An unseen warm fill on a face makes sense when a campfire flickers just below the frame.|fire Visible fire,lamp Hidden fill,cat Warm face
Three-point lighting|The key shapes the face, the fill softens its shadows and a back light separates the outline from the background.|:three
Rim light|Light from behind catches a narrow strip along the subject’s edge. A pale outline can keep a dark character visible against a dark forest.|:rim|rim lighting
Bounce card and fill light|Fill light lifts the dark side of a subject. A white bounce card does this by reflecting the key light back into the shadows.|sun Key light,sign White reflector,cat Softer shadows|bounce card fill light
Light portals|Mark an opening like a skylight to guide more lighting samples through it. This reduces noise when a small opening lights a large room.|home Window,search Aim samples,sun Find sky
MegaLights-style stochastic lighting|Spend a fixed number of samples per pixel on likely light sources and filter the noise. More lights competing for those samples can make shadows grainier.|lamp Many lights,search Sample a few,pc Filter noise|MegaLights stochastic lighting
Light leaking prevention|If a probe across a wall lights a closed room, check which probes the surface can see. Reduce the weight of samples hidden behind the wall.|=sun Outside probe,box Solid wall,home Shaded room|light leaks
Physical light units|Lumens measure total visible light output. Candela measures intensity in a direction. Lux measures how much light lands on each square meter.|=lamp Lumens · output,eye Candela · direction,map Lux · surface|physically based light units lux lumens candela
Kelvin color temperature|A lamp near 2700 K looks warm and orange. Under the same white balance, a 6500 K lamp looks much cooler. The scale describes color independently of brightness.|:kelvin|colour temperature
Time-of-day lighting|Drive the sun angle, sky color and light intensity from a clock. As evening approaches, shadows stretch and windows start to glow.|=sun Noon,cloud Dusk,lamp Night|time of day
RT translucency|Trace rays through a transparent surface to find the scene behind it. A thick glass edge bends the view as the ray enters and leaves the glass.|*8 Refractive glass|ray traced translucency
#Shadows and darkness
Shadow maps|Render depth from a light’s viewpoint. If another surface lies closer to the light along the same line, the point is in shadow.|^map
Cascaded shadow maps|Split the view into distance ranges. Give nearby shadows more detail and let distant shadows cover a wider area.|%cascades
Virtual shadow maps|Split a very large shadow map into small pages. Render detailed pages where the camera needs them and reuse unchanged ones.|%pages
Ray-traced shadows|Send a ray from the surface toward the light. If an object blocks it, the surface loses that light’s contribution.|^shadow
PCF and PCSS|PCF softens shadows by averaging nearby depth comparisons. PCSS varies the softness with the distance between blocker and receiver.|^soft|soft shadows
Shadow bias|A depth offset prevents shadow acne. Slope bias adds more where depth changes rapidly across the light’s shadow map. Too much detaches the shadow (peter-panning).|^bias|acne peter-panning slope bias
Contact shadows|Fine shadows where objects nearly touch help them look anchored to the ground.|^contact
Ambient occlusion|Creases receive less surrounding light. SSAO and GTAO estimate this from screen depth, while RTAO traces rays through the scene.|^ao|SSAO GTAO RTAO
Specular occlusion|Nearby geometry blocks some reflection directions. A polished surface in a crevice should reflect less of the open sky.|^spec
Bent normals|A bent normal points toward the average unblocked direction above a surface, helping lighting come from the open side.|^bent
Capsule shadows|Simple rounded shapes stand in for body parts to cast inexpensive, soft character shadows.|^capsule|characters
Cascade blending|Near the boundary between two shadow maps, sample both and fade between their results. This hides the sudden change in detail as the camera moves.|:cascade|cascaded shadow maps
Screen-space shadows|March from a visible point toward the light using the camera’s depth image. A thin railing can cast a shadow until its image leaves the screen.|camera View depth,search Check toward light,sign Railing shadow
Distance field shadows|A distance field tells you how far the nearest surface is. Take long steps through empty space and shorter ones near an obstacle to test a path to the light.|:march|signed distance field SDF
Cloud shadows|Project cloud density along the sun’s rays onto the ground. A moving bank of clouds sends broad patches of shade across a valley.|:cloud
HBAO+|NVIDIA’s screen-space ambient occlusion method groups pixels with similar sampling patterns. It can shade at full resolution to keep narrow details around edges.|camera Scene depth,gear Group samples,pc Fine occlusion|horizon based ambient occlusion plus
Distance field AO|Probe a distance field in several directions above a surface. Nearby walls block more surrounding light, even if the camera can’t see them.|=box Nearby wall,mountain Distant cliff|distance field ambient occlusion DFAO
Baked AO|Store how enclosed each point is in a texture or vertex colors. Bolt holes stay dark at little runtime cost, even if you later remove the bolts.|gear Sample crevices,map Save shading,box Reuse on mesh|baked ambient occlusion
Micro-shadowing|Estimate how tiny surface features block direct light. Pores in a rock can darken at grazing angles even when the shadow map sees only a flat slab.|*0 Smooth,10 Pitted stone|microshadowing
Horizon-based occlusion|Look outward in several directions for the highest blocking angle. A close wall raises the local horizon and hides more of the sky than a distant one.|:horizon|HBAO horizon based ambient occlusion
GTAO|Ground-truth ambient occlusion finds horizons in slices of the depth image. It weighs open directions more when they face the surface head-on, estimating diffuse light access.|camera Depth slices,search Find horizons,gear Weight by angle|ground truth ambient occlusion
#Materials and surfaces
BRDF|A bidirectional reflectance distribution function describes how much light arriving from one direction reflects toward a viewer in another.|^brdf
GGX microfacets|A surface acts like many tiny mirrors. GGX describes how their angles vary, shaping the highlight and its long, soft edges.|*3 Smooth,4 Rough|microfacet model
Specular highlights|The bright glint on a ball is a reflection of the light source. Move your head and the glint slides across the ball, even when the lamp and ball stay still.|*1 Look for the glint
Energy compensation|Light can bounce between tiny surface facets before escaping. Accounting for those extra bounces keeps rough metals from looking too dark.|^scatter|multi-scatter
Clear coat|A smooth transparent layer adds a sharp reflection over the material underneath, like lacquer over car paint.|*0 Matte base,2 Clear coat
Sheen|Tiny fibers catch light at shallow angles, giving fabrics like velvet a soft glow around the edges.|*6 Velvet sheen
Anisotropy|Fine grooves stretch reflections in a preferred direction, creating the streak of light you see on brushed metal.|*20 Polished,5 Brushed
Subsurface scattering|Light enters a material and comes out somewhere else. This softens shadows in wax, skin and marble.|*7 Wax,24 Marble|SSS
Translucency and transmission|Transmission lets light pass through. Scattering along the way makes a translucent material blur what’s behind it.|*8 Clear glass,7 Cloudy wax
Thin-film interference|Reflections from the two sides of a thin layer reinforce different colors at different angles, like a soap bubble.|*9 Soap film
Fresnel|Most surfaces reflect more light when viewed at a grazing angle. Look for the brighter rim around a glass sphere.|*8 Stronger at the rim
Roughness and metalness|Roughness controls how broad reflections look. Metalness tells the shader whether the base color tints reflections or diffuse light.|*1 Plastic,3 Smooth metal,4 Rough metal
Albedo and base color|Base color leaves out highlights and shadows. On painted wood it describes diffuse reflectance (albedo). On bare copper it tints the mirror-like reflection.|*14 Wood · diffuse,20 Gold · reflection|albedo base color
Roughness maps|A texture controls how widely reflections spread across a surface. A worn handle can have a crisp reflection on the polished grip and blurry reflections along its rough edges.|*3 Low roughness,4 High roughness
Normal mapping|A texture changes the direction each point appears to face. Light reveals bumps while the model’s outline stays smooth.|*11 Apparent relief
Detail normal maps|Tile fine grain over a leather seat’s broad folds. Orient the detail normals relative to the main normal at each point so the grain follows the folds as light moves.|*11 Broad relief,13 Fine grain
Height maps|Each texel stores one elevation relative to a chosen level. A shader can use those values to shift texture samples for apparent depth or move vertices for actual relief.|map Height texture,gear Displace,mountain Relief
Parallax occlusion mapping|Trace into a height texture to shift surface details as the view changes. Raised parts can hide lower ones without adding geometry.|^pom|POM
Displacement and tessellation|Tessellation adds smaller triangles. Displacement moves their vertices, so raised details can change the actual silhouette.|*11 Shading only,12 Raised geometry
Detail maps|A second, finely scaled texture adds close-up features like pores or scratches to a larger surface.|*13 Leather grain,14 Wood grain
Triplanar mapping|Project a texture from three axes and blend the results according to surface direction. Steep cliffs avoid stretched textures.|^tri
Texture bombing|Scatter and rotate small texture pieces to hide the repeating pattern of a tiled surface.|@tiling|anti-tiling
Stochastic texturing|Give each region a stable random offset into a texture. Blend samples from adjacent regions across their borders so a gravel path loses its grid without gaining visible seams.|map Repeated tile,gear Random offsets,leaf Blended ground
Decals|Project a small image onto an existing surface to add marks such as footprints or painted signs.|@decal
Weathering masks|A mask sets the strength of an effect across a surface. On a painted door, a wear mask exposes wood at the edges while a dirt mask builds up grime in the grooves.|*15 Fresh paint,16 Worn paint|wear masks grime dirt masks
Wetness and puddles|A wet surface often looks darker and more reflective. Water gathering in low spots creates smoother patches.|*17 Dry mud,18 Wet mud
Snow and dust accumulation|Use surface direction and exposure to decide where material settles. Upward-facing areas usually collect more.|*10 Bare stone,19 Snow cover
Texel density|The number of texture pixels per unit of surface controls sharpness. Matching density keeps adjacent objects equally detailed.|@texel
Virtual texturing|Break a large texture into tiles. Keep only the visible tiles at the level of detail the camera needs.|%tiles
Scanned materials|Photogrammetry reconstructs surface shape and color from overlapping photos of a real material.|camera Many views,gear Reconstruct,mountain Surface model|photogrammetry
Material layering|Blend different materials with a mask so each keeps its own color, texture and response to light.|*10 Stone,22 Moss,19 Snow|blending
Moss and age layers|Paint a mask for damp cracks and shaded stone. An age slider can reveal moss first in the wettest pockets, then spread it outward while exposed ridges stay bare.|*10 New stone,22 Moss layer|moss age layers
Micro-displacement|Move very finely subdivided geometry with a height texture. Small ridges in a stone can break its outline and cast tiny shadows.|*11 Shaded bumps,12 Raised surface|microdisplacement
Vertex color blending|Paint weights onto mesh vertices. Interpolation between them lets an artist fade from rock to moss across a triangle without a separate mask texture.|*10 Bare rock,22 Moss-covered|vertex colour blending
Height-based blending|Compare the heights of two materials as they mix. A thin layer of snow fills gaps between stones before it covers the tallest stones.|*10 Stone,19 Snow in gaps|height blending
Screen-space subsurface scattering|Spread the light on visible skin across nearby pixels. Depth checks help keep a cheek’s soft shading from bleeding onto the background.|camera Skin pixels,gear Filter light,cat Softer shadows|screen space SSS
Texture atlases|Pack many images into one texture. Each sprite uses coordinates for its own rectangle, with padding to keep neighboring colors from leaking in.|:atlas|texture atlas
Trim sheets|Lay reusable strips of detail in a texture. Map the same carved border along many columns and door frames by lining up their texture coordinates.|:trim
Tileable textures|Opposite edges match so a texture repeats without a seam. A distinctive crack can still reveal the grid as it repeats across a floor.|:tile|seamless textures
Deferred decals|Project a mark onto visible surfaces by changing stored material data before lighting. A muddy footprint can darken a floor and change its roughness.|shoe Footprint,map Edit surface data,lamp Light the result
Mesh decals|A thin piece of geometry follows the underlying shape and carries a detail like a stitched seam. It can wrap around corners where a flat projection stretches.|=box Base mesh,sign Fitted patch
Curvature maps|Record where a surface bends outward or inward. An artist can target raised edges for chipped paint and recessed grooves for dirt.|*15 Painted,16 Worn edges
Procedural materials|Build a surface from rules, patterns and noise. Changing one seed can rearrange the veins in marble while keeping their width and color consistent.|gear Noise and rules,map Vein pattern,gem Marble
#Reflections
Screen-space reflections|Use the current image to find what a surface reflects. The reflection can vanish when its source moves off screen.|%ssr|SSR
Ray-traced reflections|Follow a reflected ray into the 3D scene. It can find objects behind the camera or hidden from the main view.|^reflect
Planar reflections|Render the scene again from a mirrored camera to create an accurate reflection on a flat surface like still water.|%planar
Box-projected reflections|A reflection probe stores a view from one spot. Projecting it onto a room-sized box makes the reflection shift as you walk around.|^box|reflection probes box projection
Glossy reflections|Small surface imperfections spread reflected light, making the reflected scene look blurry.|%gloss
Hybrid reflections|Try screen data first, trace rays for missing parts, then fall back to a saved reflection probe where needed.|pc Screen,eye Trace ray,camera Probe fallback|screen-space ray traced probe
Hi-Z SSR|Follow a reflection across a pyramid of depth images. Skip empty regions in large steps and switch to finer pixels near a possible hit.|map Coarse depth,search Refine hit,eye Reflection|hierarchical Z screen space reflections
Stochastic SSR|Vary the reflection ray direction across pixels and frames to sample a rough surface. Combining the noisy results produces a soft reflection.|*3 Smooth mirror,4 Rough reflection|stochastic screen space reflections
#Sky, air and water
Atmospheric scattering|Air molecules scatter blue light more strongly than red. This Rayleigh scattering makes clear skies blue and leaves the direct sun warmer after a long path through air at sunset.|%sky|physically based sky Rayleigh scattering
Aerial perspective|Distant objects lose contrast and take on the color of the air between you and them. Far mountains look pale blue.|%distance
Volumetric fog|Light scatters inside a 3D volume of air. A renderer can divide that volume into camera-aligned cells called froxels.|%fog|froxels
Light shafts|Beams appear when mist or dust scatters sunlight passing through gaps in clouds or trees.|%rays|god rays
Volumetric clouds|Clouds contain varying densities of water droplets in 3D. Light passing through them creates bright rims and shaded interiors.|%clouds
Participating media|Smoke, water or fog can absorb light and scatter it in new directions as it travels.|^media
Dust and haze|Draw nearby dust motes as individual specks. Farther away, model their combined effect as haze that scatters sunlight into the view and softens dark outlines.|=star Single mote,cloud Many particles,mountain Hazy ridge|dust haze
Height fog|Fog density changes with altitude. A valley can fill with mist while the mountaintops stay clear.|%low
Rain effects|Streaks show falling drops, splashes mark impacts and small ripples show where drops hit water.|%rain|rain streaks splashes
Rain and snow particles|Spawn particles near the camera and retire them on impact. Stretch fast drops along their velocity for rain. Give snowflakes a slower fall and sideways drift in gusts.|=drop Rain streaks,cloud Snow flurries|rain snow particles
FFT ocean|A fast Fourier transform combines many wave frequencies and directions into a moving ocean surface.|~waves Wave height
Foam and whitecaps|Breaking waves trap air in water. Patches of bright foam appear along steep crests and fade behind them.|%foam
Shoreline wetness|A dark band along the shore marks where water recently reached. It dries gradually as the water retreats.|%shore
Underwater light|Water absorbs some colors faster than others. Reds fade with distance, and scattered light makes distant objects hazy.|%underwater|scattering absorption
Depth-based water color|Estimate the water thickness along the view from the surface to the submerged scene. As that distance grows, fade the visible bottom toward the water’s own color.|=mountain Visible bottom,drop Longer path,eye Stronger tint|depth based water color
Refraction|Light changes direction as it crosses between materials. That’s why a straight stick looks bent where it enters water.|^refract
Mie scattering|Droplets and aerosols often scatter visible colors together and strongly favor the forward direction. Look for the pale glow around the sun on a hazy day.|=sun Sunlight,cloud Bright haze
Exponential height fog|Fog density falls by the same fraction for each equal climb in height. If it halves every 50 meters, it drops to a quarter after 100 meters.|:fog
Sky dome|Surround the camera with the inside of a large hemisphere. Drawing the sky there keeps distant clouds from sliding past like nearby scenery as you walk.|:dome|skydome
Star field and night sky|Place stars by direction on a distant sky. Rotate the field with the time of night, and fade the dimmest stars first as dawn brightens the sky.|:stars|star field night sky
Moonlight|Moonlight is reflected sunlight. A game can use a faint directional light for its long shadows and adjust exposure so the player can still see.|:moon
Weather system|A shared weather state drives clouds, rain, sound and surface wetness. After the rain stops, puddles can dry gradually as sunlight returns.|cloud Storm,drop Wet ground,sun Drying
Heat shimmer|Hot air bends light unevenly. Small animated offsets in where the shader reads the background make distant objects wobble above a fire.|fire Hot air,gear Shift samples,tower Wavy outline|heat distortion
Gerstner waves|Move surface points in loops that carry them toward the crest and apart in the trough. This creates steep peaks and broad valleys without simulating a whole ocean.|:wave
Shoreline waves|Waves slow in shallow water. The crests crowd together and can steepen into breakers that wash up the beach.|:shore
Ripples|A drop sends rings across a pond. Animate their radius outward and reduce their height over time. The changing surface tilt bends the reflected image as each ring passes.|drop Splash,gear Spread rings,eye Distorted image
Flow maps|Two texture channels store the local direction and speed of flow. Sliding water detail along those vectors lets a stream split around a rock.|:flow
#Camera
Tone mapping|A curve fits a wide range of scene brightness into a display’s range. ACES and AgX handle bright highlights and color differently.|%tone|ACES AgX
Filmic tone curve|The toe eases shadows toward black. A steeper middle keeps contrast in midtones, and the shoulder compresses bright highlights so clouds fade gently toward white.|~filmic Display brightness
AgX|AgX maps a wide brightness range to a display. As exposure rises, intense colors gradually lose saturation. A red neon tube can keep a red halo around a nearly white core.|=fire Rich color,star Bright core
ACES|The Academy Color Encoding System manages color across production. Its output transform fits scene brightness and colors to a target display, such as an HDR TV.|camera Scene values,gear Output transform,pc Display|Academy Color Encoding System
Exposure and eye adaptation|Exposure controls image brightness. Adjusting it over time mimics your eyes adapting as you step from sunlight into shade.|%exposure
Color grading|Shift colors and contrast to set a mood. A lookup table, or LUT, stores the changes so you can apply them consistently.|%grade|colour grading LUT
White balance|Adjust color channels so a neutral surface looks neutral under warm or cool light.|%balance
Physical camera|Aperture affects focus depth, shutter time affects motion blur and ISO changes image brightness. All three influence exposure.|=eye Aperture,clock Shutter,star ISO
Depth of field|Only part of the scene stays sharp. Out-of-focus highlights form soft shapes called bokeh.|%focus|bokeh
Motion blur|Movement during an exposure stretches moving objects into streaks, giving a still frame a sense of speed.|%blur
Per-object motion blur|A runner’s swinging foot can streak past a sharp background in a locked shot. Per-pixel motion vectors include the foot’s own movement, which camera motion alone would miss.|=camera Still camera,shoe Moving foot
Bloom and glare|Bright highlights spread into the surrounding image, making a light appear to glow beyond its edges.|%bloom
Lens flare|Light reflecting inside a lens creates extra streaks or bright shapes across the picture.|%flare
Chromatic aberration|Different colors focus slightly apart, leaving colored fringes around high-contrast edges.|%chroma
Vignetting|The corners of the image darken, drawing attention toward the center.|%vignette
Film grain|Tiny irregular variations in brightness add texture, like grains in film or noise from a digital sensor.|%grain|sensor noise
Lens distortion|A lens can bow straight lines outward or inward, especially near the edges of a wide shot.|%lens
Halation|Bright edges develop a warm reddish halo, mimicking light that scatters back through film.|%halo
Image stability|Details hold their shape and position as the view moves. A stable horizon makes it easier to track the action.|%stable
Temporal anti-aliasing|TAA combines samples from slightly shifted frames to smooth jagged edges. It needs to track which pixels still match.|@taa|TAA
Jitter|Shift the projection by a fraction of a pixel each frame. Where an edge crosses a pixel, one sample may land on the object and the next on the background. TAA combines them.|:jitter|rendering subpixel jitter temporal anti-aliasing TAA
Temporal upscaling|TAAU combines a lower-resolution frame with detail from older frames to reconstruct a larger image.|%taau|TAAU
TSR|Unreal Engine’s Temporal Super Resolution builds a sharper, larger image over time. Where a moving player reveals a wall, TSR must reject old player pixels to avoid a ghost trail.|clock Old samples,search Reject stale pixels,pc Reconstruct|temporal super resolution
MSAA, FXAA and SMAA|MSAA samples coverage within pixels. FXAA smooths edges in the finished image, while SMAA looks for specific edge patterns to blend.|@aa|anti-aliasing
Ghosting|Old image data lingers after an object moves, leaving a faint trail behind it.|@trail
Disocclusion|A moving object reveals part of the background that was hidden in the previous frame. Those pixels need fresh information.|@reveal
Motion vectors|Small arrows record how far each visible point moved between frames. They help match the new image with the old one.|@vectors
Temporal reprojection|Use a pixel’s motion vector to find where the same surface was last frame. If a wheel moved five pixels right, look five pixels left in the old image for its history.|eye Current pixel,map Look left 5 px,clock Prior sample
Denoising|SVGF combines samples over time and estimates noise. An à-trous filter then smooths at increasing distances while protecting edges.|%noise|SVGF a-trous
Specular aliasing|A subpixel glint can blink as you move. One form of specular anti-aliasing raises roughness where surface directions vary within a pixel, spreading the glint to reduce flicker.|%glint|specular anti-aliasing
Mipmapping|Store progressively smaller copies of a texture. Using a smaller copy at a distance reduces shimmer and unnecessary detail.|@mip|mip mapping
Anisotropic filtering|Sample a texture along the direction it stretches in the view. Roads stay sharper as they recede toward the horizon.|@filter
Temporal stability|A detail should keep a consistent brightness across frames. Rapid changes between light and dark look like flicker.|~flicker Brightness|flicker
Blue noise and dithering|A fine pattern of tiny variations hides visible color bands in a gradient. Blue noise avoids distracting clumps.|@dither
Blue noise sampling|Give neighboring pixels different sample positions on a light using a blue noise pattern. With very few shadow rays, this can break up broad blotches into finer grain.|lamp Area light,gear Vary ray positions,eye Fine grain
NRD-style denoising|NVIDIA Real-Time Denoisers use depth, surface direction, roughness and motion to decide which nearby or past ray samples can safely smooth a noisy pixel.|=map Surface data,clock Past samples,eye Cleaner image|NRD denoising
EV100 exposure|EV100 expresses a camera exposure setting relative to ISO 100. Raise it by one stop and the same scene contributes half as much light to the image.|:ev|exposure value
Local exposure|Adjust brightness by region so a dark interior and a sunlit window both retain detail. Too much correction can leave halos along the window frame.|=home Lift interior,sun Hold bright sky
Anamorphic flare|An anamorphic lens can stretch a bright light into a long horizontal streak. The streak moves with the light as it crosses the shot.|:streak|anamorphic lens flare
Sharpening|Increase contrast across nearby pixels to make edges look crisper. Push too far and bright or dark outlines appear along those edges.|:sharp|image sharpening
Cine camera|A virtual cinema camera models a film gate, lens and focus distance. Pulling focus from a face to a doorway redirects attention without moving the camera.|camera Focus near,cat Face,home Focus far|cinematic camera
Focal length and sensor size|A longer lens narrows the view on a fixed sensor. A larger sensor sees more through the same lens if the lens covers it. Camera position sets perspective.|:fov|focal length sensor size field of view
DLSS|NVIDIA’s DLSS Super Resolution uses a trained model to combine lower-resolution frames and motion data. A thin fence can look steadier as the camera pans.|pc Fewer pixels,gear Neural model,eye Finer detail|deep learning super sampling
FSR|AMD’s FidelityFX Super Resolution family includes several ways to upscale. FSR 1 works on one frame, while FSR 2 also reuses detail from past frames.|=pc FSR 1 · single frame,clock FSR 2 · history|FidelityFX super resolution
XeSS|Intel’s XeSS Super Resolution uses a neural network to reconstruct a larger image over time. Accurate motion vectors help it keep a moving character’s edges clear.|cat Moving subject,map Motion vectors,pc Reconstruct|Xe super sampling XeSS-SR
Frame generation|Estimate extra images between rendered frames to smooth visible motion. Those extra images show no new simulation steps, so controls may still feel slow.|:frames|frame interpolation
#Geometry and detail
Virtualized geometry|Split a detailed mesh into small groups of triangles called meshlets. Load and draw only the groups needed for the current view.|@mesh|meshlets
Mesh shaders|Small GPU workgroups can select, generate and process groups of triangles before the GPU draws them.|gear GPU group,mountain Build triangles,pc Draw
Alpha to coverage|Convert opacity into the fraction of samples a surface covers within each pixel. This softens cutout edges like leaves.|@coverage
Alpha testing vs. blending|Testing keeps or discards each pixel at a cutoff. Blending mixes the surface color with what’s behind it.|@alpha
Order-independent transparency|Combine overlapping transparent surfaces so the final color stays consistent regardless of drawing order.|@oit
Hair and fur strands|A groom defines how strands grow, bend and clump. Artists can comb guide curves to shape a lock of hair or fur. Strand directions shape its highlights and silhouette.|@hair|hair groom strand hair
Cloth simulation|Model fabric as connected points that respond to gravity, wind and collisions while limiting how far they stretch apart.|@cloth
Skinning and blend shapes|Skinning moves vertices with a skeleton. Blend shapes mix sculpted poses to create changes like a smile.|=cat Bone pose,heart Expression
Silhouette detail|A tower’s spires make its outline recognizable. Check the shape at gameplay size. If dark trees swallow the spires, frame them against brighter sky or leave a gap behind them.|@silhouette|silhouette readability
Beveled edges|A narrow angled edge catches a line of light. A wear mask can also expose the underlying material along that edge.|@bevel|bevelled edges edge wear
Hierarchical instanced meshes|Organize copies of one mesh into nested spatial groups. If a whole grove lies outside the view, the renderer can skip it in a single test.|tree Tree mesh,map Group by region,eye Cull a grove|HISM hierarchical instanced static meshes
Octahedral impostors|Bake views from directions arranged on an unfolded octahedron. As the camera moves, blend nearby views on a flat stand-in to suggest a solid object.|camera Many angles,map Octahedral atlas,tree Blended view
Weighted normals|Give large faces more influence over shared shading directions. Broad panels can look flat while a thin bevel catches a clean highlight.|=box Broad face,gem Bright bevel|weighted vertex normals
Smoothing groups|Faces in the same group can share shading normals along an edge. Separate groups keep a crease sharp even when the faces share positions.|=box Hard corner,gem Smooth transition
Kitbashing|Combine existing parts into a new design. A tower roof, a door and pieces of a ship can become a strange little workshop.|=tower Spare roof,box Hull pieces,home Workshop
Modular assets|Build pieces to common dimensions and connection points. Walls, doors and corners then snap together into many different rooms.|:modular|modular kits
Runtime virtual texturing|Draw material results into texture tiles as the game runs. A rock shader can read the ground’s cached color to blend its base into a hillside.|mountain Terrain,map Cache tiles,box Sample on rock|RVT
#Nature
Foliage translucency|Shade both faces of a thin leaf so its underside stays visible. Add light transmitted from the opposite side to make the leaf glow when the sun is behind it.|@leaf|two-sided foliage shading leaf backlighting
Wind animation|Layer a slow trunk sway with faster branch movement and small, quick leaf flutters.|~wind Movement
Vertex wind|Paint a bend weight on each vertex of a plant. A vertex shader scales the wind offset by that weight, keeping roots fixed while the tips swing through a wide arc.|=tree Root · zero weight,leaf Tip · full weight
Wind system|Store wind speed and direction across the world. As a gust travels, grass and smoke sample the field at their own positions. A heavy branch responds more slowly than a leaf.|=tree Sway,leaf Flutter,cloud Drift
Grass blades|Narrow, tapered strips catch light and bend independently, giving a meadow depth even at ground level.|@grass
Grass instancing|Draw many copies of one grass clump together. Vary position, rotation and tint per instance to break up repetition. Overlapping blades can still shade the same pixel many times.|leaf One clump,map Instance data,gear Draw copies
Procedural scattering|Rules place many objects across a landscape. Random spacing, size and rotation keep the pattern from looking regular.|@scatter
Rock and debris scattering|Scatter fallen rocks below cliffs. Reject slopes too steep for loose debris to rest on, sink each stone slightly into the ground and leave room around larger boulders.|mountain Cliff base,search Test slope,gear Space by size|rocks debris scattering
Biome rules|Local conditions determine what grows where. Wet ground might support reeds while exposed rock stays nearly bare.|@biome|ecotope
Tree growth models|L-systems repeat branching instructions. Space colonization grows branches toward nearby points in open space.|@growth|space colonization L-systems
Leaf litter|Scattered fallen leaves break up a bare ground texture and show where trees have shed foliage.|@litter
Ground cover|Low plants, stones and litter break up repeating terrain textures. Thin the cover along a worn path and thicken it at the edges to show where people walk.|=leaf Thick verge,shoe Worn path,leaf Thick verge
Terrain blending|Fade an object’s base into the surrounding ground using shared colors and textures. A rock then looks embedded in the soil.|@terrain|objects into ground
Landscape layers|Paint a weight for each terrain material at each point. A trail can mix rock and mud underfoot while a separate moss layer grows stronger along the damp edges.|*10 Rock,17 Mud,22 Moss
Erosion and hydrology|Water follows slopes, carries soil away and deposits it downstream. Repeated flow carves channels into terrain.|mountain Steep slope,drop Runoff,map River channel
Pivot Painter|Pack branch pivots and orientations into textures. A vertex shader reads them so each limb bends around its own joint as the tree sways.|tree Branches,map Pivot data,leaf Rotate in wind
Grass interaction|Record where a character presses through grass. Nearby blades bend away from the path and spring back as the stored influence fades.|shoe Step,map Bend nearby,leaf Recover
Dithered LOD transition|Switch models a few pixels at a time. Where the old mesh drops a pixel, the new one can fill it, softening the sudden change in shape.|:dither|dithered level of detail
#Audio
Spatial audio|A head-related transfer function models how your head and ears change a sound from each direction, helping you locate it in headphones.|@hrtf|HRTF
Occlusion and obstruction|A barrier blocks or weakens direct sound. You may still hear muffled sound traveling around it or reflecting off nearby walls.|@muffle
Reverb zones|Change the pattern of echoes as the player moves between spaces. Convolution reverb uses a recorded acoustic response to recreate a room.|~reverb Echo level|convolution reverb
Doppler effect|A moving sound source has a higher pitch as it approaches and a lower pitch as it moves away.|@doppler
Ambience beds|A continuous background layer, like wind and distant insects, gives a scene a sense of place between louder sounds.|%ambience
Ambient soundscapes|Layer a steady forest bed with calls from individual trees. At dusk, space the bird calls farther apart and bring up nearby crickets so the place changes around the listener.|=cloud Wind bed,tree Local calls,clock Dusk transition
Randomized variation|Small changes in pitch or volume make repeated sounds like footsteps feel less mechanical.|~pitch Footstep pitch|pitch volume
Audio LOD|Use simpler sound processing for distant sources. A faraway crowd can share one recording instead of playing every voice.|=speaker Nearby voices,note Distant mix
Adaptive music|The soundtrack responds to gameplay. An extra rhythm layer can enter when a quiet walk turns into a chase.|@music|dynamic music
Sound priority|When more sounds play than the engine can handle, keep the most important ones audible and drop or pause the others.|@voices|voice limiting
Ambisonics|Encode a sound field around a listening point in directional components. Rotate the field with the listener’s head and decode it for speakers or headphones.|note Sound field,gear Rotate,speaker Decode|ambisonic audio
Procedural audio|Generate sound from rules during play. Tire slip can drive the pitch and loudness of synthesized squealing as a car skids.|gear Wheel slip,note Synthesize,speaker Tire squeal
Dynamic mixing|Adjust the balance of sounds as play changes. Lower the music during dialogue and ease it back up after the line ends.|:mix|audio ducking
Footstep surface detection|At foot contact, test the ground beneath the shoe and read its surface type. Use that result to choose a gravel crunch or a wooden knock.|shoe Foot lands,search Check material,speaker Play step
#Production and quality
Feature flags and kill switches|A flag turns a feature on or off without a new build. A kill switch lets the team quickly disable a feature causing problems.|@switch
A/B captures|Record the same shot with one setting changed. Keeping the camera and timing fixed makes the effect easy to spot.|%ab
Blind review|Hide which version is which so reviewers judge what they see without knowing who made it or what changed.|%blind
Reference matching|Compare a render with a target photo and adjust light, scale and materials until the important details line up.|camera Reference,eye Compare,gear Adjust|photo targets
Look development|Try materials and lighting together to decide how a scene should look before applying the style across the game.|*14 Wood,24 Marble,20 Gold
Telemetry and heatmaps|Record events during play and plot their locations. A cluster of failed jumps can reveal a tricky ledge.|@heatmap
Playtesting|Watch real players try the game. Seeing where they hesitate or get lost can reveal problems the team missed.|pad Try the level,eye Observe,sign Missed turn
Crash reporting|When a game stops unexpectedly, a report captures details such as the build and call stack so developers can trace the failure.|pc Crash,mail Send report,search Trace cause
Bisecting regressions|Test the build halfway between a working version and a broken one. Keep halving the range until you find the first bad change.|@bisect
Visual regression testing|Compare a new screenshot with a trusted baseline and highlight changed pixels to catch unintended visual differences.|@diff
#Animation and characters
Control Rig|A rig exposes handles for posing a skeleton. In Unreal Engine, a Control Rig graph can turn one hand control into coordinated shoulder, elbow and wrist rotations.|pad Hand control,gear Solve joints,cat Arm pose
Skeletal animation|Animate joints relative to their parents. Turning a shoulder carries the elbow and hand along, while bending the elbow adds a second motion. Skinning makes the mesh follow.|=cat Shoulder,gear Elbow,box Hand target
Full-body IK|Solve several targets together across a skeleton. To reach a high shelf, a character can lift a shoulder and lean the torso while both feet stay planted.|=shoe Planted feet,cat Leaning torso,box Reach target|full body inverse kinematics FBIK
Animation blending|Mix joint poses with changing weights. During a walk-to-run transition, matching the footfalls helps keep feet from sliding as one clip takes over.|:blend
Blend spaces|Place clips on axes such as speed and direction. The character’s current values pick a mix of neighboring clips, like a jog partway into a left turn.|:space|blendspace
State machines|States describe what plays now. Transition rules decide when to switch. A jump can enter the falling state when vertical speed turns negative.|shoe Jump,cloud Fall,flag Land|animation state machine
Motion warping|Adjust a clip’s movement over a chosen interval to reach a target. The same vault can land on ledges at slightly different distances.|shoe Recorded vault,gear Adjust travel,flag Ledge target
Additive animation|Store a change from a reference pose and layer it onto another animation. A breathing motion can lift the chest during both an idle and a walk.|=shoe Base walk,heart Add breathing,cat Combined pose
Eye shading|A clear curved cornea bends the view of the iris and catches a bright reflection. Keeping that glint separate gives the eye a sense of depth.|:eye
Facial animation|Animate facial joints or blend-shape weights over time. For a surprised reaction, widen the eyes first, lift the brows and let the jaw drop a few frames later.|eye Eyes widen,cat Brows lift,clock Jaw follows
Skin shading|Light scattering beneath the skin softens shadows. At the surface, fine pores break up highlights and lower roughness can give an oily forehead a sharper glint than a cheek.|=sun Soft light,drop Surface sheen,search Pores
Retargeting|Map motion between skeletons with different proportions. Matching a hand’s destination as well as joint angles helps a shorter character reach a handle.|=cat Source pose,gear Map bones,shoe Match contacts|animation retargeting
#VFX and physics
Particle systems|An emitter spawns small elements with their own position, velocity and lifetime. Sparks can fly outward, fall under gravity and fade as they cool.|:sparks
GPU particles|Update many particles in parallel on the graphics processor. A snowstorm can fill the screen without the CPU stepping through every flake.|pc GPU,gear Parallel updates,cloud Thousands of flakes
Niagara-style VFX|Build an effect from emitters and reusable modules. A campfire system can let flames, smoke and embers share one intensity control while each moves differently.|=fire Flames,cloud Smoke,star Embers|Niagara visual effects
Flipbook textures|Store animation frames in a grid on one texture. Change the sampled rectangle as a particle ages to turn a flat square into a puff of smoke.|:flip|sprite sheet flipbook
Soft particles|Fade a particle where its depth approaches the scene surface behind it. Smoke then blends into the ground without a sharp line cutting through the puff.|:soft
Fluid simulation|Track how liquid or gas moves through space. A velocity field can carry dye around a rock and curl it into an eddy downstream.|drop Dye,map Flow field,gear Swirl
Smoke and fire simulation|Carry heat, fuel and smoke with moving gas. Hot gas rises, fresh air curls into the plume and cooling smoke drifts away.|fire Heat,cloud Rising plume,leaf Wind drift|smoke fire simulation
Destruction|Let an object lose support and break apart during play. Breaking a bridge pier can release the span above it and open a new route below.|tower Intact,gear Support fails,flag Path opens
Fracture|Divide a solid into pieces along chosen break lines. Small chunks near an impact and larger ones farther away suggest where the force hit.|:fracture
Rigid body physics|A rigid object can move and spin while keeping its shape. Push a crate off center and the same impulse can send it sliding and turning.|:rigid|rigidbody
Vehicle physics|Tire forces depend on load and slip. Braking hard uses some of the available grip, leaving less for turning into a corner.|:grip
Soft body|Simulate a deformable object with internal forces that resist changes in shape. A rubber ball flattens on impact and rebounds as it regains its shape.|:squish|soft body physics
Debris|Small fragments fly off a larger break and help show its direction and scale. A game can retire settled chips early to save simulation time.|:chips
Impact effects|Place the effect at the contact point and use the surface normal to aim fragments outward. The material decides what flies off, such as sparks from steel or dust from stone.|gear Hit steel,search Read surface,star Sparks fly out
Screen-space effects|Work in image coordinates using buffers like scene color and depth. A reflection or shadow that relies on those buffers alone can miss objects hidden behind the front surface.|camera Visible surfaces,map Color and depth,pc Screen pass
#World building
Data layers|Group world objects by purpose or state. Switching between intact and ruined building layers can show the same town before and after a battle.|=home Intact town,fire Battle,tower Ruins
World Partition and streaming|Unreal’s World Partition groups spatial content into cells. A streaming source loads nearby cells. Place one at a teleport destination to prepare the area before the player arrives.|map World cells,flag Destination,home Load before arrival|world partition streaming
Procedural content generation|Rules turn inputs into game content. A dungeon generator might arrange rooms, connect doors and check that a path reaches the exit before accepting the layout.|home Place rooms,map Connect doors,flag Verify route|PCG
Level instances|Place reusable copies of a small level inside a larger one. Edit the shared shop interior once and each instance can inherit the change.|map Shop layout,home First shop,home Second shop
Landscape sculpting|Raise, lower and smooth terrain with brushes. A broad stroke forms a ridge and a flattening pass cuts a shelf for a road.|mountain Raise ridge,gear Flatten ledge,sign Roadbed
Spline tools|Shape a smooth path by moving control points and handles. A fence can follow the curve with posts spaced by distance along it.|:spline
Road generation|Build a strip of road along a path. Offset its edges by half the width, bank turns and shape the terrain to meet the shoulders.|:road
Set dressing|Arrange props to tell a story about a space. A half-packed bag and an open door can suggest that someone left in a hurry.|=bag Packed bag,mail Unread letter,home Open door
Composition|Arrange shapes inside the frame to guide attention. Framing a distant tower between nearby trees gives the eye a destination and a sense of depth.|:frame
Leading lines|Use paths, rails or repeating edges to guide the eye toward a focal point. A winding road can point straight to the next objective.|:lines
Value hierarchy|Group light and dark shapes so the strongest contrast falls on the most important subject. Check in grayscale to see whether the goal still stands out.|:value
Color scripting|Plan a sequence of palettes across scenes. A warm home, a cold journey and a golden return can trace an emotional arc before any dialogue is written.|:palette|colour scripting
Scale reference|Place a familiar object beside an unfamiliar one. A tiny doorway at the base of a tower tells you how tall the tower must be.|:scale
Clutter and props|Small objects give a room signs of use. Cluster tools near a workbench and leave the exit clear so the player can still read the route.|=gear Tools,box Supplies,flag Clear exit|clutter props
`.trim();

const cards = [];
const groups = [];
for (const line of source.split("\n")) {
  if (line.startsWith("#")) groups.push(line.slice(1));
  else {
    const [title, description, art, aliases = ""] = line.split("|");
    const group = groups.at(-1);
    const slug = title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/-$/, "");
    cards.push({ title, description, art, aliases, group, slug, index: cards.length });
  }
}
