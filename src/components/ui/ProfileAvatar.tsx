import React, { useState } from 'react';
import { PROFILE } from '../../data/profile';
import { MonogramMark } from './BotanicalMotifs';
import './ProfileAvatar.css';

export type ProfileAvatarSize = 'sm' | 'lg' | 'xl';

interface ProfileAvatarProps {
  size?: ProfileAvatarSize;
  alt?: string;
  className?: string;
}

const SIZE_PIXELS: Record<ProfileAvatarSize, number> = {
  sm: 38,
  lg: 68,
  xl: 164,
};

/**
 * Displays Danny's profile photo from /images/profile.jpg at the requested
 * size tier, falling back to the DA monogram if the image fails to load.
 */
export const ProfileAvatar: React.FC<ProfileAvatarProps> = ({
  size = 'lg',
  alt = `Portrait of ${PROFILE.fullName}`,
  className = '',
}) => {
  const [imageFailed, setImageFailed] = useState(false);

  if (imageFailed) {
    return (
      <MonogramMark
        size={size === 'sm' ? 'sm' : 'lg'}
        className={`${size === 'xl' ? 'profile-avatar--xl ' : ''}${className}`.trim()}
      />
    );
  }

  const pixelDimension = SIZE_PIXELS[size];

  return (
    <img
      src={`${import.meta.env.BASE_URL}images/profile.jpg`}
      alt={alt}
      width={pixelDimension}
      height={pixelDimension}
      onError={() => setImageFailed(true)}
      className={`profile-avatar profile-avatar--${size} ${className}`.trim()}
    />
  );
};
