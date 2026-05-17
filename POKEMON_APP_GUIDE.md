# 📖 Pokémon App Learning Guide (React Native & Expo)

This guide breaks down exactly how this app works, file by file, to help you understand React Native concepts as a beginner. This guide heavily focuses on **Component Attributes (Props)** to show you exactly how we control the behavior of the UI.

---

## 🏗️ 1. The Home Page (`app/index.tsx`)
This is the main screen of the application. It fetches the Pokémon data, handles filtering/searching, and displays a scrolling grid.

### 🧩 Core Components & Their Attributes (Props)
React Native components use attributes (called "props" in React) to change how they look and behave. Here are the most important ones used on the Home Page:

- **`<SafeAreaView>`**:
  - `edges={["left", "right"]}`: Tells the component to only protect the left and right sides of the screen (useful for landscape mode). We leave out "top" because the native Stack Header automatically handles the top safe area!
- **`<StatusBar>`**: 
  - `style="dark"`: Changes the phone's top status bar (battery, wifi icons, clock) to dark text.
- **`<TextInput>`** (The Search Bar):
  - `placeholder="Search"`: The text that appears when the input is empty.
  - `placeholderTextColor="#999"`: Changes the color of the placeholder text to a soft gray.
  - `value={searchQuery}`: Binds the text box to our React state so React always knows what is typed inside it.
  - `onChangeText={setSearchQuery}`: A callback that fires every time the user types a letter, updating our state.
- **`<TouchableOpacity>`** (The Buttons):
  - `activeOpacity={0.7}`: Controls how transparent the button gets when you press and hold your finger on it.
  - `onPress={() => ...}`: The function that runs when the user taps the button.
- **`<Modal>`** (The Sort/Filter Popups):
  - `visible={isSortModalVisible}`: A boolean (`true` or `false`) that controls whether the popup is currently on-screen.
  - `transparent={true}`: Removes the default solid background so it acts as an overlay over the screen behind it.
  - `animationType="fade"`: Tells the phone to smoothly fade the popup in and out instead of instantly snapping it on screen.
- **`<FlatList>`** (The Pokémon Grid): This is the most complex and powerful component in React Native!
  - `data={filteredAndSortedPokemons}`: The array of Pokémon objects you want to display.
  - `keyExtractor={(item) => item.id.toString()}`: A function that tells React how to uniquely identify each row. This is crucial for scrolling performance.
  - `renderItem={({ item }) => <PokemonCard item={item} />}`: A function that returns the actual UI component for a single row.
  - `numColumns={2}`: Magically turns a standard vertical list into a 2-column grid!
  - `contentContainerStyle={styles.listContent}`: Applies padding to the *inside* of the scrollable area (useful for adding space at the very bottom of the list).
  - `columnWrapperStyle={styles.columnWrapper}`: Applies styles to the rows of the grid (useful for adding a horizontal gap between the two columns).
  - `showsVerticalScrollIndicator={false}`: Hides the ugly default scrollbar on the right side of the screen.
  - `onEndReached={handleLoadMore}`: Triggers our custom function when the user scrolls near the bottom of the list.
  - `onEndReachedThreshold={0.5}`: Tells the list to trigger `onEndReached` when you are exactly 50% of a screen's length away from the absolute bottom.
  - `ListFooterComponent={...}`: Allows us to render a Loading Spinner right at the bottom of the scrolling list when `isFetchingMore` is true.

---

## 🃏 2. The Pokémon Card (`components/PokemonCard.tsx`)
This is a reusable component that represents a single Pokémon in the grid.

### 🧩 Core Components & Their Attributes (Props)
- **Props (`{ item }`)**: This component accepts an `item` object containing the specific Pokémon's data (name, types, image URL).
- **`<TouchableOpacity>`**:
  - `onPress={() => router.push(...)}`: Uses Expo Router to navigate the user to the details page, passing the Pokémon's unique ID directly into the URL!
- **`<Image>`** (from `expo-image`): A high-performance image component used instead of the default React Native image.
  - `source={{ uri: item.sprites... }}`: We pass an object with a `uri` string to load an image directly from the web.
  - `contentFit="contain"`: Ensures the image scales down to fit perfectly inside its box without being cropped (similar to `object-fit: contain` in CSS).
  - `transition={200}`: An amazing built-in feature that automatically adds a smooth 200-millisecond fade-in animation when the image finishes downloading!
- **`<Text>`**:
  - `numberOfLines={1}`: Truncates long Pokémon names with an ellipsis (`...`) so it never wraps to a second line and breaks our beautiful card layout!

---

## 📊 3. The Details Page (`app/pokemon/[id].tsx`)
This page shows in-depth stats and information for a specific Pokémon.

### 🧩 Core Components & Their Attributes (Props)
- **`<Stack.Screen>`**: 
  - `options={{ title: capitalizedName }}`: This component doesn't actually render UI on the page itself. Instead, it tells the Expo Router navigation system what title to put inside the native header at the top of the phone!
- **`<ScrollView>`**: 
  - `showsVerticalScrollIndicator={false}`: Hides the scrollbar.
  - `contentContainerStyle={styles.sheetContent}`: Just like FlatList, we style the inner content container to ensure there is enough padding at the very bottom of the screen so the user can scroll past the last item.

### ⚙️ How it Works under the hood
- **URL Parameters**: It uses `useLocalSearchParams()` to read the `id` from the URL.
- **Data Fetching**: It uses a `useEffect` to fetch that specific Pokémon's full data from the PokeAPI based on the `id`.

### 🎨 Styling Highlights (`styles/details.styles.ts`)
- **Hero Image Pull-Up**: The Pokémon image has a negative margin (`marginTop: -20`) to pull it upwards into the header space, creating a dynamic, popping effect.
- **Bottom Sheet Design**: The main content wrapper has `borderTopLeftRadius: 32` and `borderTopRightRadius: 32` combined with a negative top margin to look like a sheet of paper sliding up over the background.
- **Progress Bars**: The stat bars are built using two nested `<View>` components. The outer view has a gray background, and the inner view has a dynamic inline style (`width: "X%"`) and color to visually represent the stat value!
