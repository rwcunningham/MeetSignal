import { Button } from "@progress/kendo-react-buttons";
import { Avatar } from "@progress/kendo-react-layout";
import { Camera } from "lucide-react";

export default function ProfilePictureUploader({ user, onChangeAvatar }) {
  const changeImage = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    onChangeAvatar(URL.createObjectURL(file));
  };

  return (
    <div className="avatar-uploader">
      <Avatar type="image" size="large">
        <img src={user.avatarUrl} alt="" />
      </Avatar>
      <div>
        <strong>{user.name}</strong>
        <span>{user.currentRole || user.role}</span>
        <label className="file-action">
          <Camera size={16} />
          Change photo
          <input type="file" accept="image/*" onChange={changeImage} />
        </label>
      </div>
    </div>
  );
}
