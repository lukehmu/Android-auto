import {
  CarPlay,
  GridTemplate,
  PaneTemplate,
} from "@g4rb4g3/react-native-carplay";
import { getPhotos, type Photo } from "../photos/photo-data";

let gridTemplate: GridTemplate | null = null;
let paneTemplate: PaneTemplate | null = null;
let currentIndex = 0;

function buildPaneConfig(photo: Photo, index: number, total: number) {
  return {
    title: `${index + 1} / ${total}`,
    headerAction: { type: "back" as const },
    pane: {
      image: { uri: photo.uri },
      items: [
        { text: photo.title, detailText: `Photo ${index + 1} of ${total}` },
      ] as [{ text: string; detailText: string }],
    },
    actions: [
      { id: "prev", title: "Prev", type: "custom" as const },
      { id: "next", title: "Next", type: "custom" as const },
    ] as [
      { id: string; title: string; type: "custom" },
      { id: string; title: string; type: "custom" },
    ],
  };
}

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
      paneTemplate = null;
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
        this.onPhotoSelect?.(index);
        this.showPhotoViewer(index);
      },
    });

    CarPlay.setRootTemplate(gridTemplate);
  },

  showPhotoViewer(index: number) {
    const photos = getPhotos();
    const photo = photos[index];
    if (!photo) return;

    currentIndex = index;

    if (paneTemplate) {
      // Update in-place for smooth prev/next transitions
      paneTemplate.updateTemplate(buildPaneConfig(photo, index, photos.length));
      return;
    }

    paneTemplate = new PaneTemplate({
      ...buildPaneConfig(photo, index, photos.length),
      onBackButtonPressed: () => {
        paneTemplate = null;
        CarPlay.popTemplate();
      },
      onActionButtonPressed: ({ buttonId }) => {
        const next =
          buttonId === "next"
            ? (currentIndex + 1) % photos.length
            : (currentIndex - 1 + photos.length) % photos.length;
        currentIndex = next;
        this.onPhotoSelect?.(next);
        this.showPhotoViewer(next);
      },
    });

    CarPlay.pushTemplate(paneTemplate);
  },

  getCurrentIndex() {
    return currentIndex;
  },

  teardown() {
    gridTemplate = null;
    paneTemplate = null;
  },
};
