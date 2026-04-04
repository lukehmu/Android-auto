import { CarPlay, GridTemplate } from "@g4rb4g3/react-native-carplay";
import { getPhotos } from "../photos/photo-data";

let gridTemplate: GridTemplate | null = null;
let currentIndex = 0;

export const AndroidAutoModule = {
  onPhotoSelect: undefined as ((index: number) => void) | undefined,

  setup() {
    CarPlay.registerOnConnect(() => {
      console.log("Android Auto connected");
      this.showPhotoGrid();
    });

    CarPlay.registerOnDisconnect(() => {
      console.log("Android Auto disconnected");
      gridTemplate = null;
    });
  },

  showPhotoGrid() {
    const photos = getPhotos();

    gridTemplate = new GridTemplate({
      title: "Photo Slideshow",
      buttons: photos.map((photo) => ({
        id: photo.id,
        titleVariants: [photo.title],
        image: photo.thumbnail,
      })),
      onButtonPressed: ({ index }) => {
        currentIndex = index;
        const photo = photos[index];
        if (photo) {
          console.log("Selected photo:", photo.title);
          this.onPhotoSelect?.(index);
        }
      },
    });

    CarPlay.setRootTemplate(gridTemplate);
  },

  getCurrentIndex() {
    return currentIndex;
  },

  teardown() {
    gridTemplate = null;
  },
};
