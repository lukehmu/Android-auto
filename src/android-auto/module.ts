import { CarPlay, ListTemplate } from "@g4rb4g3/react-native-carplay";
import { mediaData } from "./media-data";

let listTemplate: ListTemplate | null = null;

export const AndroidAutoModule = {
  setup() {
    CarPlay.registerOnConnect(() => {
      console.log("Android Auto connected");
      this.showMediaBrowser();
    });

    CarPlay.registerOnDisconnect(() => {
      console.log("Android Auto disconnected");
      listTemplate = null;
    });
  },

  showMediaBrowser() {
    listTemplate = new ListTemplate({
      title: "Media Browser",
      items: mediaData.map((item) => ({
        text: item.title,
        detailText: item.artist,
      })),
      onItemSelect: async ({ index }) => {
        const track = mediaData[index];
        if (track) {
          console.log("Selected:", track.title);
        }
      },
    });

    CarPlay.setRootTemplate(listTemplate);
  },

  teardown() {
    listTemplate = null;
  },
};
